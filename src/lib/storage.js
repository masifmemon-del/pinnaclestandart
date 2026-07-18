import { supabase } from '@/lib/customSupabaseClient';

/**
 * Handles form submissions securely with Supabase.
 * 
 * Strategy:
 * 1. Attempt to call Supabase Edge Function 'handle-submission'.
 *    - This handles both database storage AND sending the email via Resend.
 * 2. If Edge Function fails (network, timeout, cold start), Fallback to Direct DB Insert.
 *    - This ensures the lead is captured in the database even if the email service is temporarily unreachable.
 * 
 * @param {string} formName - Unique identifier for the form (e.g., 'contact_inquiry', 'franchise_application')
 * @param {object} data - Form data payload
 */
export const saveSubmission = async (formName, data) => {
  console.log(`[Storage] Processing submission for: ${formName}`, data);
  
  // 1. Try Edge Function (Preferred path: DB + Email)
  try {
    const { data: result, error: funcError } = await supabase.functions.invoke('handle-submission', {
      body: { formType: formName, data }
    });

    // Check for network/invocation errors (e.g., 500 Internal Server Error)
    if (funcError) {
      console.warn('[Storage] Edge Function invocation warning:', funcError);
      throw funcError; 
    }
    
    // Check for logical errors returned by the function itself
    if (result && result.success === false) {
      throw new Error(result.error || 'Unknown function error');
    }

    // ---------------------------------------------------------
    // DETAILED DEBUGGING LOGS FOR USER
    // ---------------------------------------------------------
    if (result?.emailStatus === 'missing_api_key') {
      console.error(
        '%c[Email Error] RESEND_API_KEY is missing!', 
        'background: #ff0000; color: #fff; padding: 4px; font-weight: bold;'
      );
      console.error('Please add RESEND_API_KEY to your Supabase Secrets.');
    } 
    else if (result?.emailStatus === 'failed_api_error') {
      console.error(
        '%c[Email Error] Resend API rejected the request:', 
        'background: #ff6b6b; color: #fff; padding: 4px;'
      );
      console.dir(result.emailDebug);
    } 
    else if (result?.emailStatus === 'sent') {
      console.log(
        '%c[Email Success] Email sent successfully!', 
        'background: #22c55e; color: #fff; padding: 4px; font-weight: bold;'
      );
      console.log('Resend ID:', result.emailDebug?.id);
    }
    // ---------------------------------------------------------

    // Return success but include email status for UI feedback
    return { 
      success: true, 
      message: 'Submission successful',
      emailStatus: result?.emailStatus,
      emailDebug: result?.emailDebug
    };

  } catch (edgeError) {
    console.warn('[Storage] Edge Function failed. Attempting Direct DB Fallback...', edgeError);
    
    // 2. Fallback: Direct Database Insert (DB only)
    try {
      const { error: dbError } = await supabase
        .from('form_submissions')
        .insert([
          { 
            form_type: formName, 
            payload: data 
          }
        ]);

      if (dbError) {
        console.error('[Storage] Direct DB Insert failed:', dbError);
        return { success: false, error: 'Storage failed: ' + dbError.message };
      }

      console.log('[Storage] Direct DB Insert success (Fallback mode)');
      return { 
        success: true, 
        message: 'Saved to database (Notification service unavailable)',
        emailStatus: 'fallback_mode'
      };

    } catch (fallbackError) {
      console.error('[Storage] Critical storage failure:', fallbackError);
      return { success: false, error: fallbackError.message };
    }
  }
};
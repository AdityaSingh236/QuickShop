const paypal = require('@paypal/checkout-server-sdk');

// PayPal environment (sandbox for testing, live for production)
function environment() {
    let clientId = process.env.PAYPAL_CLIENT_ID || 'AeGKV1l9m8SnS1vsVCk-pDv_GSC9uryLHhP_nJRfPiJF11AMoBl4i_PBkf13q3I9VOihr_UWCN_yL0VU';
    let clientSecret = process.env.PAYPAL_CLIENT_SECRET || 'EP1m_0Wd36pFaibrf0bWCQB5f6Ww0YmQA5cahn6AxFpsdPbxq1F3nhIBKH5yJEOE574KMtJKWCIRJmNR';

    // Use sandbox for testing
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
    
    // Use live environment for production
    // return new paypal.core.LiveEnvironment(clientId, clientSecret);
}

function client() {
    return new paypal.core.PayPalHttpClient(environment());
}

module.exports = { client };

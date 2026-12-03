// Stripe card decline codes, explained in plain words with what a developer should do.
// Meanings follow Stripe's decline code reference (docs.stripe.com/declines/codes), rewritten.
// detail: true means the code has its own page at /stripe-errors/<code>/

export const DECLINES = [
  {
    code: 'generic_decline', detail: true, retry: 'No, ask for another card',
    meaning: 'The bank declined without giving a reason, or Stripe Radar blocked the payment.',
    title: 'Stripe generic_decline: what "Your card was declined" means and what to do',
    why: [
      'The issuing bank said no and did not share a reason. This is the most common decline and is usually outside your control.',
      'Stripe Radar or Adaptive Acceptance blocked the payment as risky. In the Dashboard, the payment shows as blocked rather than declined by the bank.',
      'Stripe also shows fraudulent, lost_card, stolen_card and merchant_blacklist declines to the customer as generic_decline on purpose, so the real reason is not revealed.',
    ],
    fix: [
      'Open the payment in the Dashboard and read the outcome. If Radar blocked it, check which rule fired before changing anything.',
      'Show the customer a short message to try another card or contact their bank. Do not retry the same card in a loop.',
      'If many genuine customers hit this at once, look for a pattern: one country, one card type, a new Radar rule, or a missing postal code check.',
    ],
  },
  {
    code: 'insufficient_funds', detail: true, retry: 'Later, or with another method',
    meaning: 'There is not enough money or credit on the card for this amount.',
    title: 'Stripe insufficient_funds: handling it at checkout and on subscription renewals',
    why: [
      'The account behind the card does not have enough balance or credit for this charge.',
      'On subscriptions it usually shows up on a renewal, so the first payment works and a later one fails.',
    ],
    fix: [
      'At checkout, ask for another card or payment method. Retrying the same card right away almost always fails again.',
      'On subscriptions, let Smart Retries try again over the next days and send the customer to the Customer Portal to update the card. Handle invoice.payment_failed and invoice.paid so access follows the real status.',
      'Never retry from your own cron job on top of Stripe retries, or a later success can turn into a double charge.',
    ],
  },
  {
    code: 'do_not_honor', detail: true, retry: 'No, customer must call the bank',
    meaning: 'The bank declined for a reason it did not share.',
    title: 'Stripe do_not_honor decline: why it happens and what to tell the customer',
    why: [
      'do_not_honor is a bank side refusal with no detail. Common real causes are the bank fraud system, an international or online purchase block on the card, or a daily limit.',
      'It is not a bug in your integration in most cases.',
    ],
    fix: [
      'Tell the customer to contact their bank or use another card. Their bank can see the reason, you cannot.',
      'If you see do_not_honor from many cards of one country or bank, check you collect the billing address and postal code and that 3D Secure runs. Issuers approve more when they get more data.',
      'Do not keep retrying the same card. Repeated declines can make issuers trust your account less.',
    ],
  },
  {
    code: 'authentication_required', detail: true, retry: 'Yes, after the customer authenticates',
    meaning: 'The bank wants 3D Secure or another strong authentication before it approves.',
    title: 'Stripe authentication_required: fixing 3D Secure declines on checkout and off-session charges',
    why: [
      'European and other regulated cards need strong customer authentication. If the payment is confirmed without the 3D Secure step, the bank declines with this code.',
      'It is common on off-session charges, such as a subscription renewal or a saved card charged later, because the customer is not there to authenticate.',
    ],
    fix: [
      'Use Stripe Checkout, the Payment Element or PaymentSheet. They run 3D Secure automatically when the bank asks.',
      'For saved cards, create a SetupIntent or use setup_future_usage when the card is first collected, so the card is authenticated for later use.',
      'When an off-session charge still needs authentication, the PaymentIntent goes to requires_action. Email the customer a link to a page that confirms that PaymentIntent on session. For subscriptions, handle invoice.payment_action_required.',
    ],
  },
  {
    code: 'incorrect_cvc', detail: true, retry: 'Yes, with the right CVC',
    meaning: 'The security code on the back of the card does not match.',
    title: 'Stripe incorrect_cvc and invalid_cvc: what to show and when it is not the customer',
    why: [
      'The customer typed the wrong 3 or 4 digit code.',
      'If it happens on saved cards charged later, the CVC check may have failed when the card was saved and a Radar rule now blocks it.',
    ],
    fix: [
      'Show a clear message next to the CVC field and let the customer try again.',
      'In Radar settings, check whether you block on failed CVC. That is usually right, but make sure the message tells the customer what to fix.',
      'Do not log or store the CVC yourself. Stripe Elements keeps it off your server.',
    ],
  },
  {
    code: 'expired_card', detail: true, retry: 'No, needs an updated card',
    meaning: 'The card has expired.',
    title: 'Stripe expired_card: stop losing subscription renewals to expired cards',
    why: [
      'The card on file has passed its expiry date.',
      'On subscriptions, Stripe can often update card details automatically through the card networks, but not for every bank.',
    ],
    fix: [
      'Ask for a new card at checkout.',
      'For subscriptions, turn on the emails about expiring cards in the Billing settings and link customers to the Customer Portal to update the card.',
      'Handle payment_method.automatic_updated or customer.updated if your app stores card details such as the last four digits.',
    ],
  },
  {
    code: 'processing_error', detail: true, retry: 'Yes, once',
    meaning: 'Something failed while the card was being processed.',
    title: 'Stripe processing_error: when to retry and how to avoid a double charge',
    why: [
      'A temporary problem between Stripe, the network and the bank.',
    ],
    fix: [
      'Let the customer try again once. If it fails again, they should use another card or contact the bank.',
      'If your server retries, reuse the same PaymentIntent or send an idempotency key, so a slow success and a retry cannot both charge.',
    ],
  },
  {
    code: 'card_velocity_exceeded', detail: true, retry: 'No, customer must contact bank',
    meaning: 'The customer has gone over a balance, credit or transaction limit on the card.',
    title: 'Stripe card_velocity_exceeded: limits, testing mistakes and what to tell customers',
    why: [
      'The card hit a limit set by the bank, such as too many payments in a short time or a spending cap.',
      'It also shows up when the same real card is used again and again while testing in live mode.',
    ],
    fix: [
      'Ask the customer to use another card or contact their bank.',
      'Test with Stripe test cards in test mode, not a real card in live mode.',
    ],
  },
  {
    code: 'transaction_not_allowed', detail: true, retry: 'No, customer must contact bank',
    meaning: 'The bank does not allow this kind of transaction on this card.',
    title: 'Stripe transaction_not_allowed: online, international and recurring blocks',
    why: [
      'The card is not enabled for this type of purchase, for example online, international or recurring payments.',
    ],
    fix: [
      'Ask the customer to enable online or international payments in their banking app, or use another card.',
      'If most of these come from one country, offer a local payment method that Stripe supports there.',
    ],
  },
  {
    code: 'card_not_supported', detail: true, retry: 'No, another card',
    meaning: 'The card does not support this type of purchase.',
    title: 'Stripe card_not_supported: what it means for your checkout',
    why: [
      'The card cannot be used for this purchase type, for example some prepaid or corporate cards, or recurring billing on a card that only allows one-time payments.',
    ],
    fix: [
      'Ask for another card or payment method.',
      'If you only accept certain card types, say so before checkout, not after the decline.',
    ],
  },
  {
    code: 'currency_not_supported', detail: true, retry: 'No, another card or currency',
    meaning: 'The card cannot pay in this currency.',
    title: 'Stripe currency_not_supported: card and currency mismatches',
    why: [
      'The issuing bank does not allow the card to be charged in the currency you sent.',
    ],
    fix: [
      'Check the currency you pass when creating the PaymentIntent or Checkout Session.',
      'Offer the customer their local currency if your Stripe account supports it, or ask for another card.',
    ],
  },
  {
    code: 'issuer_not_available', detail: true, retry: 'Yes, after a short wait',
    meaning: 'Stripe could not reach the bank to authorize the payment.',
    title: 'Stripe issuer_not_available: temporary bank outages and safe retries',
    why: [
      'The bank or its processor was not reachable at that moment.',
    ],
    fix: [
      'Let the customer try again shortly. If it keeps failing, another card.',
      'Reuse the same PaymentIntent for the retry so you never create a second charge.',
    ],
  },
  {
    code: 'duplicate_transaction', detail: true, retry: 'Check first',
    meaning: 'A payment with the same amount and card was made a moment ago.',
    title: 'Stripe duplicate_transaction: check before charging again',
    why: [
      'The same card was charged the same amount very recently. Often a double click or a retry from your own code.',
    ],
    fix: [
      'Look for a recent successful payment for that order before asking the customer to pay again.',
      'Use one PaymentIntent per order and idempotency keys on create calls. Disable the pay button after the first click.',
    ],
  },
  {
    code: 'testmode_decline', detail: true, retry: 'No, use a real card',
    meaning: 'A Stripe test card was used for a real payment.',
    title: 'Stripe testmode_decline: a test card used in live mode',
    why: [
      'Someone entered a Stripe test card number, such as 4242 4242 4242 4242, on a live checkout.',
      'If your own team sees this, the frontend may still use a live publishable key while you meant to test.',
    ],
    fix: [
      'Tell the customer to use a real card.',
      'Check that each environment has the matching publishable and secret keys, pk_test with sk_test and pk_live with sk_live.',
    ],
  },
  {
    code: 'invalid_account', detail: true, retry: 'No, customer must contact bank',
    meaning: 'The card, or the account behind it, is not valid.',
    title: 'Stripe invalid_account decline: closed or invalid card accounts',
    why: [
      'The card or the bank account linked to it is closed or not valid any more.',
    ],
    fix: [
      'Ask for another card. On subscriptions, send the customer to update their card in the Customer Portal.',
    ],
  },
  { code: 'authentication_not_handled', retry: 'Yes, run 3D Secure', meaning: 'Authentication was required but the payment went ahead without it, so the bank declined again.' },
  { code: 'approve_with_id', retry: 'Yes, once', meaning: 'The payment could not be authorized. Try once more, then the customer should contact the bank.' },
  { code: 'call_issuer', retry: 'No', meaning: 'Declined for a reason the bank did not share. The customer should call the bank.' },
  { code: 'do_not_try_again', retry: 'No', meaning: 'Deprecated. Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'fraudulent', retry: 'No', meaning: 'Stripe suspects fraud. Show it to the customer as a generic decline.' },
  { code: 'incorrect_address', retry: 'Yes, with the right address', meaning: 'The address entered does not match the card.' },
  { code: 'incorrect_number', retry: 'Yes, with the right number', meaning: 'The card number is wrong.' },
  { code: 'incorrect_pin', retry: 'Yes, with the right PIN', meaning: 'Wrong PIN on a card reader payment.' },
  { code: 'incorrect_zip', retry: 'Yes, with the right postal code', meaning: 'The billing postal code is wrong.' },
  { code: 'invalid_amount', retry: 'Check the amount', meaning: 'The amount is invalid or above what the card allows.' },
  { code: 'invalid_cvc', retry: 'Yes, with the right CVC', meaning: 'The CVC is wrong.' },
  { code: 'invalid_expiry_month', retry: 'Yes, with the right date', meaning: 'The expiry month is wrong.' },
  { code: 'invalid_expiry_year', retry: 'Yes, with the right date', meaning: 'The expiry year is wrong.' },
  { code: 'invalid_number', retry: 'Yes, with the right number', meaning: 'The card number is wrong.' },
  { code: 'invalid_pin', retry: 'Yes, with the right PIN', meaning: 'The PIN is wrong.' },
  { code: 'lost_card', retry: 'No', meaning: 'The card is reported lost. Show it as a generic decline.' },
  { code: 'merchant_blacklist', retry: 'No', meaning: 'The payment matched your own Stripe block list. Show it as a generic decline.' },
  { code: 'new_account_information_available', retry: 'No', meaning: 'The card or its account is not valid. The customer should contact the bank.' },
  { code: 'no_action_taken', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'not_permitted', retry: 'No', meaning: 'The payment is not permitted. The customer should contact the bank.' },
  { code: 'offline_pin_required', retry: 'Yes, insert card and PIN', meaning: 'A card reader payment needs the card inserted with a PIN.' },
  { code: 'online_or_offline_pin_required', retry: 'Yes, with a PIN', meaning: 'A card reader payment needs a PIN.' },
  { code: 'pickup_card', retry: 'No', meaning: 'The card cannot be used, it may be reported lost or stolen.' },
  { code: 'pin_try_exceeded', retry: 'No, another card', meaning: 'Too many wrong PIN attempts.' },
  { code: 'reenter_transaction', retry: 'Yes, once', meaning: 'The bank could not process it. Try once more.' },
  { code: 'restricted_card', retry: 'No', meaning: 'The card cannot be used for this payment, it may be reported lost or stolen.' },
  { code: 'revocation_of_all_authorizations', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a cancelled recurring authorization.' },
  { code: 'revocation_of_authorization', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a cancelled recurring authorization.' },
  { code: 'security_violation', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'service_not_allowed', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'stolen_card', retry: 'No', meaning: 'The card is reported stolen. Show it as a generic decline.' },
  { code: 'stop_payment_order', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a stop payment request at the bank, which shows up on recurring charges.' },
  { code: 'try_again_later', retry: 'Yes, later', meaning: 'Deprecated. Try again later, then the customer should contact the bank.' },
  { code: 'withdrawal_count_limit_exceeded', retry: 'No, another method', meaning: 'The customer has hit a balance or credit limit.' },
  { code: 'mobile_device_authentication_required', retry: 'Yes, tap again', meaning: 'A tap to pay payment needs the customer to authenticate on their phone.' },
]

export const DETAILED = DECLINES.filter((d) => d.detail)

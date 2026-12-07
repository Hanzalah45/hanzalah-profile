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
    metaTitle: 'Stripe card_velocity_exceeded: Meaning and Fix',
    metaDescription: 'card_velocity_exceeded means the card hit a balance, credit or transaction limit. What to do next and how it differs from insufficient_funds.',
    updated: '2026-12-07',
    answer: 'Short answer: card_velocity_exceeded means the customer has exceeded the balance, credit limit or transaction amount limit available on their card. Stripe says the customer needs to contact their card issuer for more information. Do not retry the same card in a loop. Ask for another card or a call to the bank.',
    compare: [
      ['card_velocity_exceeded', 'The customer has exceeded the balance, credit limit or transaction amount limit available on the card.', 'The customer contacts the card issuer.'],
      ['withdrawal_count_limit_exceeded', 'The customer has exceeded the balance or credit limit available on the card.', 'The customer uses an alternative payment method.'],
      ['insufficient_funds', 'The card has insufficient funds to complete the purchase.', 'The customer uses an alternative payment method.'],
      ['do_not_honor', 'The card was declined for an unknown reason.', 'The customer contacts the card issuer.'],
      ['generic_decline', 'The card was declined for an unknown reason, or Stripe Radar or Adaptive Acceptance blocked the payment.', 'The customer contacts the card issuer.'],
    ],
    faq: [
      ['What should the customer do after card_velocity_exceeded?', 'Stripe says the customer needs to contact their card issuer for more information. In your checkout, show a short message and offer another card.'],
      ['How is card_velocity_exceeded different from insufficient_funds?', 'card_velocity_exceeded means a balance, credit limit or transaction amount limit was exceeded, and Stripe tells the customer to contact the card issuer. insufficient_funds means the card does not have enough funds, and Stripe tells the customer to use another payment method.'],
    ],
    sources: [{ label: 'Stripe docs: decline codes', url: 'https://docs.stripe.com/declines/codes' }],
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
    metaTitle: 'Stripe invalid_account decline: meaning and fix',
    title: 'Stripe invalid_account decline: closed or invalid card accounts',
    why: [
      'The card or the bank account linked to it is closed or not valid any more.',
    ],
    fix: [
      'Ask for another card. On subscriptions, send the customer to update their card in the Customer Portal.',
    ],
  },
  {
    code: 'call_issuer', detail: true, retry: 'No, customer must call the bank',
    meaning: 'The bank declined for a reason it did not share and wants the customer to call it.',
    title: 'Stripe call_issuer decline: what it means and what to tell the customer',
    why: [
      'The issuing bank refused the payment and asks the cardholder to call it. The real reason stays between the bank and the customer.',
      'Common causes are a fraud hold on the card, a block on online or foreign payments, or a limit the bank set on the account.',
    ],
    fix: [
      'Show a short message asking the customer to call the number on the back of the card, or to use another card.',
      'Do not retry the same card automatically. The bank will keep declining until the customer speaks to it.',
      'If many cards from one bank or country hit this, make sure you send the billing address and postal code and that 3D Secure runs.',
    ],
  },
  {
    code: 'fraudulent', detail: true, retry: 'No, show it as a generic decline',
    meaning: 'Stripe or the bank suspects the payment is fraud.',
    title: 'Stripe fraudulent decline code: why you see it and how to handle it safely',
    why: [
      'Stripe Radar or the issuing bank flagged the payment as likely fraud. It can be a stolen card, card testing, or a payment that looks very different from the cardholder\'s normal use.',
      'Stripe shows this code to you, the merchant, but the customer should only ever see a generic decline message, so a fraudster learns nothing.',
    ],
    fix: [
      'Never tell the customer the payment was flagged as fraud. Show the same message you use for generic_decline.',
      'Review the payment in the Dashboard. Check the Radar risk score and the rule that fired before you allow similar payments.',
      'If you see a burst of these from new customers, you may be under a card testing attack. Add Radar rules, rate limits and a CAPTCHA on the payment form.',
    ],
  },
  {
    code: 'lost_card', detail: true, retry: 'No, show it as a generic decline',
    meaning: 'The card was reported lost.',
    title: 'Stripe lost_card decline: what to show the customer and what to check',
    why: [
      'The cardholder or bank reported the card as lost, so the bank blocks every new payment on it.',
      'On a subscription this often appears on a renewal months after the card was saved.',
    ],
    fix: [
      'Show the customer a generic decline message, not the real reason.',
      'For subscriptions, send the customer to the Customer Portal to add a new card, and handle invoice.payment_failed so access follows the real status.',
      'Do not retry this card. It will not work again.',
    ],
  },
  {
    code: 'stolen_card', detail: true, retry: 'No, show it as a generic decline',
    meaning: 'The card was reported stolen.',
    title: 'Stripe stolen_card decline: handling it without tipping off a fraudster',
    why: [
      'The card was reported stolen and the bank blocks it. If a new customer is using it, the payment may be fraud.',
      'Stripe returns the real code to you but expects you to show a generic decline to the person paying.',
    ],
    fix: [
      'Show a generic decline message to the customer.',
      'Check the customer and order in the Dashboard. If the account is new, consider blocking it and reviewing other recent payments from the same email, IP or device.',
      'Do not retry the card.',
    ],
  },
  {
    code: 'incorrect_number', detail: true, retry: 'Yes, with the right number',
    meaning: 'The card number is wrong.',
    metaTitle: 'Stripe incorrect_number error: meaning and fix',
    title: 'Stripe incorrect_number: fixing card number errors at checkout',
    why: [
      'The customer typed a card number that the bank does not recognize, usually a typo.',
      'If it happens on many payments, a custom form may be sending the number in a wrong format.',
    ],
    fix: [
      'Ask the customer to check and re-enter the card number.',
      'Use Stripe Elements, the Payment Element or Checkout. They validate the number as the customer types and show the error next to the field.',
      'Never collect raw card numbers on your own server. That puts your whole app in PCI scope.',
    ],
  },
  {
    code: 'incorrect_zip', detail: true, retry: 'Yes, with the right postal code',
    meaning: 'The billing postal code does not match the card.',
    title: 'Stripe incorrect_zip decline: postal code checks and when to relax them',
    why: [
      'The postal code entered does not match the one the bank has for the card, and your Radar rules or the bank decline on that mismatch.',
      'It is common with customers who moved recently or who pay with a card issued in another country.',
    ],
    fix: [
      'Ask the customer to enter the billing postal code exactly as their bank has it.',
      'Check your Radar rules. A rule that blocks every postal code mismatch can stop genuine customers, so review it if declines jump.',
      'Keep collecting the postal code. Banks approve more payments when they receive it.',
    ],
  },
  {
    code: 'approve_with_id', detail: true, retry: 'Yes, once',
    meaning: 'The bank could not authorize the payment right now.',
    title: 'Stripe approve_with_id decline: retry once, then what',
    why: [
      'The issuer could not authorize the payment, usually because of a temporary problem on its side.',
      'It is one of the few decline codes where a single retry can succeed.',
    ],
    fix: [
      'Retry the payment once after a short wait.',
      'If it fails again, ask the customer to contact their bank or use another card.',
      'Do not loop retries. Several fast declines on one card can make the bank trust your account less.',
    ],
  },
  {
    code: 'reenter_transaction', detail: true, retry: 'Yes, once',
    meaning: 'The bank could not process the payment for an unknown reason.',
    metaTitle: 'Stripe reenter_transaction decline: when to retry',
    title: 'Stripe reenter_transaction decline: when a retry is the right fix',
    why: [
      'The issuing bank could not process the payment, often because of a short outage or timeout on its side.',
      'The card itself is usually fine.',
    ],
    fix: [
      'Let the customer try again, or retry once from your code after a short wait.',
      'Use an idempotency key on the retry request, so a slow network can never create two charges.',
      'If it keeps failing, the customer should contact the bank.',
    ],
  },
  {
    code: 'try_again_later', detail: true, retry: 'Yes, later',
    meaning: 'The bank declined for now and suggests trying again later.',
    title: 'Stripe try_again_later decline: what it means and how to retry safely',
    why: [
      'The issuer declined the payment for a temporary reason it did not share. Stripe lists this code as deprecated, so you will see it rarely on new payments.',
      'It shows up most on renewals and other off-session charges.',
    ],
    fix: [
      'Retry later, not right away. For subscriptions, let Stripe Smart Retries handle it instead of your own cron job.',
      'Show the customer a message to try again in a little while, or to use another card.',
      'If the same card keeps failing, the customer should contact the bank.',
    ],
  },
  {
    code: 'withdrawal_count_limit_exceeded', detail: true, retry: 'No, another method',
    meaning: 'The customer has reached a balance or credit limit on the card.',
    metaTitle: 'Stripe withdrawal_count_limit_exceeded: fix',
    title: 'Stripe withdrawal_count_limit_exceeded: what it means for checkout and renewals',
    why: [
      'The card has hit a limit set by the bank, such as a daily spending limit or the available credit.',
      'It looks like insufficient_funds to the customer and has the same fix.',
    ],
    fix: [
      'Ask the customer to use another card or payment method.',
      'On subscriptions, let Smart Retries try again over the next days and send the customer to the Customer Portal to update the card.',
      'Do not retry the same card again right away.',
    ],
  },
  {
    code: 'merchant_blacklist', detail: true, retry: 'No, show it as a generic decline',
    meaning: 'The payment matched a block list on your own Stripe account.',
    title: 'Stripe merchant_blacklist decline: when your own block list stops a payment',
    why: [
      'The card, email, IP address or other detail is on a Radar block list in your Stripe account, so Stripe declined it before it reached the bank.',
      'Someone on your team or an earlier dispute may have added it.',
    ],
    fix: [
      'Show the customer a generic decline message.',
      'If the customer is genuine, open Radar, Lists in the Dashboard and remove the matching entry.',
      'Review who can edit block lists, so genuine customers are not blocked by accident.',
    ],
  },
  { code: 'authentication_not_handled', retry: 'Yes, run 3D Secure', meaning: 'Authentication was required but the payment went ahead without it, so the bank declined again.' },
  { code: 'do_not_try_again', retry: 'No', meaning: 'Deprecated. Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'incorrect_address', retry: 'Yes, with the right address', meaning: 'The address entered does not match the card.' },
  { code: 'incorrect_pin', retry: 'Yes, with the right PIN', meaning: 'Wrong PIN on a card reader payment.' },
  { code: 'invalid_amount', retry: 'Check the amount', meaning: 'The amount is invalid or above what the card allows.' },
  { code: 'invalid_cvc', retry: 'Yes, with the right CVC', meaning: 'The CVC is wrong.' },
  { code: 'invalid_expiry_month', retry: 'Yes, with the right date', meaning: 'The expiry month is wrong.' },
  { code: 'invalid_expiry_year', retry: 'Yes, with the right date', meaning: 'The expiry year is wrong.' },
  { code: 'invalid_number', retry: 'Yes, with the right number', meaning: 'The card number is wrong.' },
  { code: 'invalid_pin', retry: 'Yes, with the right PIN', meaning: 'The PIN is wrong.' },
  { code: 'new_account_information_available', retry: 'No', meaning: 'The card or its account is not valid. The customer should contact the bank.' },
  { code: 'no_action_taken', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'not_permitted', retry: 'No', meaning: 'The payment is not permitted. The customer should contact the bank.' },
  { code: 'offline_pin_required', retry: 'Yes, insert card and PIN', meaning: 'A card reader payment needs the card inserted with a PIN.' },
  { code: 'online_or_offline_pin_required', retry: 'Yes, with a PIN', meaning: 'A card reader payment needs a PIN.' },
  { code: 'pickup_card', retry: 'No', meaning: 'The card cannot be used, it may be reported lost or stolen.' },
  { code: 'pin_try_exceeded', retry: 'No, another card', meaning: 'Too many wrong PIN attempts.' },
  { code: 'restricted_card', retry: 'No', meaning: 'The card cannot be used for this payment, it may be reported lost or stolen.' },
  { code: 'revocation_of_all_authorizations', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a cancelled recurring authorization.' },
  { code: 'revocation_of_authorization', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a cancelled recurring authorization.' },
  { code: 'security_violation', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'service_not_allowed', retry: 'No', meaning: 'Declined for an unshared reason. The customer should contact the bank.' },
  { code: 'stop_payment_order', retry: 'No', meaning: 'Declined for an unshared reason. The name points to a stop payment request at the bank, which shows up on recurring charges.' },
  { code: 'mobile_device_authentication_required', retry: 'Yes, tap again', meaning: 'A tap to pay payment needs the customer to authenticate on their phone.' },
]

export const DETAILED = DECLINES.filter((d) => d.detail)

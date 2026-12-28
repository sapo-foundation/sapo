# S A P O Terms of Use

**Last updated** December 27, 2026

**Version** 5

These Terms are an agreement between you and **Happ Technologies Inc.**, a Delaware C corporation (**SAPO**, **we**, **us**, or **our**), for the S A P O mobile apps, website and installable web app (PWA), Chrome and Firefox extensions, cloud services, subscriptions, and Multilingual phonetic representations database (the **Service**).

By using the Service, you agree to these Terms to the extent permitted by law. If you do not agree, do not use the Service. The [Privacy Policy](/privacy-policy) explains our data practices. Accepting these Terms does not replace any separately required consent to personal-data processing.

## 1. Eligibility And Accounts

You must be able to lawfully use the Service and enter into these Terms. SAPO is not directed to children under 13 or intended for people below the age at which they may lawfully use it and authorize the relevant data processing. Users under 18 also need a parent or guardian's permission. A store age rating does not override these requirements; SAPO does not offer verified parental-consent enrollment.

All **Online** translation and respelling features require sign-in through a supported provider, such as Apple or Google, and active **Polyglot** access. Use the same SAPO account across platforms. The extension uses the SAPO website session in your browser profile. Sign out of the website when using a shared browser.

Local features and the public database do not require a SAPO account or subscription. The current app does not create anonymous SAPO accounts. The mobile subscription software can assign a separate customer identifier even while you are signed out, as described in the [Privacy Policy](/privacy-policy). Do not enter personal or confidential content in a shared review or demo account.

Keep your account secure, provide accurate information where required, and do not use someone else's account without permission. Contact [support@sapo.surf](mailto:support@sapo.surf) if your account is compromised. You are responsible for account activity except where we are at fault or applicable law provides otherwise.

## 2. Features And AI Output

SAPO translates text and generates **pronunciation respellings**, which represent pronunciation using spelling conventions familiar to readers of another language. Respelling alone does not translate meaning.

**Translate and respell** mode (shown as **Translate & Respell**, enabled through **Translate first** in Respell mode) translates into your selected target language and then respells that translation using your selected respelling language. Choosing **Source** uses the original source language, detected where supported. The app may show a translation preview before respelling completes.

For **Online** requests, SAPO's backend uses Cloudflare Workers AI for standalone cloud translation. Pronunciation respelling and both stages of translate and respell mode use OpenAI through Cloudflare AI Gateway via SAPO's backend. The [Privacy Policy](/privacy-policy) describes the data sent to these providers.

**Local on mobile** supports standalone translation on compatible iOS and Android devices. Download a model from Hugging Face and load it on your device. Respelling and Translate first still use Online on mobile.

**Local on the website, PWA and extensions** supports all three operations. Load a compatible GGUF model in your browser or connect to a server that supports the Responses API. If Polyglot access changes, check the mode again before submitting text. New requests can use Online when access becomes active unless you select Local. Website and extension settings are separate.

With **Local server**, your browser sends requests and any API key directly to the configured address. The server can be remote. Use a trusted server and HTTPS for network connections. Use only servers, models and credentials you are authorized to use. Check the operator's privacy, usage and pricing terms. You are responsible for any third-party charges you authorize.

Local operations do not use SAPO cloud quota. Local errors do not automatically retry through SAPO cloud AI. Models need compatible hardware, memory and storage. Downloads use internet data, cached files may be removed and processing can drain your battery. Third-party model licenses apply.

**Browser extensions** let you highlight, translate or respell selected text on supported pages. Highlight keeps the original text. Before choosing Translate or Respell, check the extension’s mode and destination. The result can replace displayed text in your tab and may be visible to the website. Reload the page to remove temporary changes. Verify the original before quoting or acting on a result.

Output may be inaccurate, incomplete, offensive, or unsuitable. Pronunciation aids may approximate sounds and vary by accent or context. Translation or language-detection errors can affect subsequent respellings; a partial preview does not confirm completion. Review output before use. SAPO is not a professional advice or emergency service; do not rely on it for medical, legal, financial, or safety-critical decisions.

As between you and SAPO, you may use returned output, subject to applicable law and third-party rights. We do not guarantee that output is unique or free of those rights.

## 3. Subscriptions And Billing

Purchase **Polyglot** in the mobile app through Apple's App Store or Google Play where offered. RevenueCat helps verify and restore access. The website, PWA and extensions use confirmed account access and do not offer checkout. Activation or restoration can take time while the store purchase is verified.

Review the store's price, currency, billing period, renewal terms and any trial or introductory offer before confirming. The store handles payments, taxes, billing, and payment credentials; SAPO receives subscription metadata to provide access.

Payment is charged on confirmation or as disclosed for a trial. Subscriptions renew automatically unless the offer states otherwise. For Apple subscriptions, cancel at least 24 hours before the period ends. Apple may charge within the final 24 hours. For Google Play, cancel before the renewal date shown by Google. A trial converts to the disclosed paid subscription unless canceled by the store's deadline; eligibility and unused-trial forfeiture follow the offer and store rules.

Manage or cancel through the mobile app’s **Settings > Manage subscription**, [Apple subscriptions](https://apps.apple.com/account/subscriptions), or [Google Play subscriptions](https://play.google.com/store/account/subscriptions). Cancellation ordinarily takes effect at the end of the paid period; trial access may end sooner under store rules. Use **Restore purchases** in mobile Settings with the relevant store and SAPO accounts to restore access. A store subscription can be linked to only one SAPO account at a time. If the app reports that the purchase is linked to another account, sign in to the original SAPO account or contact support before buying again.

**Deleting the app or your SAPO account does not cancel store billing.** Refunds and billing disputes are handled by the store unless applicable law or app-store rules require otherwise. You do not need to cancel before requesting account deletion.

Your purchase terms and mandatory consumer rights control. Material price or paid-feature changes require the notice and consent required by law, with cancellation and remedies where applicable. Statutory withdrawal, conformity, repair, price-reduction, and refund rights remain available. Where early digital supply affects a cooling-off or withdrawal right, the required express request, consent, and acknowledgment must be obtained separately; these Terms do not waive those rights.

## 4. Usage Limits

All Online translation and respelling requests require active **Polyglot** access. The same subscription allowance applies across devices, the website, the PWA and extensions. We count **Unicode code points** in the original input, including spaces and punctuation. A single visible symbol can count more than once.

| Plan     | Translation per request | Respelling per request | Translation per subscription period | Respelling per subscription period |
| -------- | ----------------------: | ---------------------: | ------------------: | -----------------: |
| Polyglot |       10,000 characters |       2,000 characters |  500,000 characters | 100,000 characters |

Standalone translation uses the translation allowance. Respelling and Translate first use the respelling allowance. A combined request counts the original input once, without a second charge for the translation or its length.

SAPO reserves quota for an accepted Online request. A pending reservation can reduce available quota for up to five minutes. These deductions affect your allowance only. They do not trigger additional store payments.

- SAPO counts usage as the backend starts sending output. **With Translate first, the translation preview can use the full input count even if respelling never starts.**
- If the request ends before usage is counted, SAPO releases the reservation or lets it expire. Once counted, usage can remain deducted even if you stop the request, lose the connection or never see the result. Statutory remedies for defective services remain available.
- Repeating an Online request can use more quota. Viewing an existing result from page memory does not.

The reset date follows the subscription period reported through RevenueCat. For a monthly plan, allowances renew each subscription month, which may differ from a calendar month. The purchase terms and any more favorable allowances promised at purchase remain in effect.

Unused quota does not roll over unless stated. Restoring a purchase or deleting and recreating an account does not reset usage for the same subscription period. Up to three concurrent reservations are allowed per user. Other proportionate technical and abuse-prevention limits may apply.

Local requests have a **2,000-character input limit** across supported modes. Model capacity and output limits can also affect completion.

## 5. Your Content And Privacy

You retain your rights in submitted content. For content you send to SAPO, you grant SAPO and its service providers a limited, non-exclusive, worldwide, royalty-free license to process it only for your requested feature and necessary security, troubleshooting, and legal obligations described in the [Privacy Policy](/privacy-policy), for as long as those purposes require. This does not authorize selling or publishing your content, training SAPO-owned AI models with it, or unrelated product development, and does not replace a required legal basis or consent.

This license does not give SAPO rights to text processed solely on your device or sent directly to a server you choose. If you use a server, its operator’s terms govern its processing.

Submit only content you have the right to use. Keep passwords, payment credentials, government identifiers, health records, biometric information and other highly sensitive data out of submitted text. Remove unnecessary personal information. Entering sensitive text is not explicit consent to special-category processing. Cloud providers may retain content as described in the Privacy Policy. For text selected on other websites, respect confidentiality, copyright and applicable site rules. Only submit content you may share with the selected provider.

The Privacy Policy and applicable law control any conflict about privacy or data protection.

## 6. Multilingual Phonetic Representations

A portion of SAPO's revenue will be used to develop **Multilingual phonetic representations**, our open phonetic database of written forms, phonetic transcriptions (including the International Phonetic Alphabet, or IPA), and pronunciation respellings across languages. Browse available entries on the [database page](/multilingual-phonetic-representations); coverage may expand over time.

Using the app does not contribute your input, intermediate translation, or output to the public database. The current browser is read-only. MPR uses AI to generate pronunciations and respellings separately from your requests. Entries may contain errors. Funding the database does not give subscribers ownership, governance, or revenue rights. SAPO determines its development and release process.

MPR publishes its database under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/). This covers its language records, word entries, frequencies, IPA transcriptions, pronunciation respellings, and MPR's rights in the database compilation. See [About the database](/multilingual-phonetic-representations/about/) and [Data sources & attribution](/multilingual-phonetic-representations/about/attribution/) for details and source credits. Written forms and frequencies from wordfreq retain their source license and attribution notices. The applicable data licenses take precedence over these Terms for the material they cover.

## 7. Acceptable Use

Do not use the Service to violate law or others' rights, submit unlawful or harmful content, compromise accounts or security, overload the Service, or evade quotas and subscription checks. You need permission to automate access to SAPO’s hosted services, scrape them, resell access or otherwise exploit them commercially unless an applicable license permits it. This restriction does not limit your use of returned output under section 2. These restrictions do not override rights granted by law or an open-source or dataset license.

Reuse of MPR data under CC BY-SA 4.0 does not require separate permission from SAPO.

Report harmful or unlawful output or other concerns to [support@sapo.surf](mailto:support@sapo.surf), providing only the information needed to investigate.

## 8. Account Deletion And Termination

On mobile, go to **Settings > Data controls > Delete account**. On the website or PWA, open **Settings > Delete account**. Extension users can use the website. Request the verification email and open its private link within one hour while signed in to the same account. Opening the link in the mobile app can confirm deletion automatically. In the browser select **Confirm account deletion**. If the link expires, request another. Deletion applies across platforms.

If the link fails or you cannot access the account, see [Delete account](/delete-account) or email [support@sapo.surf](mailto:support@sapo.surf) with the subject **SAPO Account Deletion** and your account email. We may need to verify your identity. Account deletion ends account access and starts cleanup as described in the [Privacy Policy](/privacy-policy). It does not cancel store billing or clear all local files and settings.

You may stop using the Service at any time. We may restrict or end access for breaches, abuse, security or legal requirements, or discontinuation of the Service. Where reasonably possible and lawful, we provide reasons, notice, and an opportunity to resolve the issue. Contact support to request review. Ending paid access without your breach is subject to legally required notice and refunds or other remedies. Termination does not remove accrued rights, privacy rights, or obligations that must survive, and does not automatically cancel store billing.

## 9. App Licenses And Third Parties

For App Store copies, [Apple's Standard End User License Agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) governs the app license unless the store specifies a custom agreement. Happ Technologies Inc. is the Application Provider. These Terms supplement it for SAPO's services; the applicable app license controls any conflict about licensing the app. Apple is not a party to these supplemental Terms. Happ Technologies provides support at [support@sapo.surf](mailto:support@sapo.surf).

For other copies, we grant a limited, non-exclusive, non-transferable license to use the app on devices you own or control, subject to store rules and mandatory law. Happ Technologies and its licensors own SAPO's software, designs, branding, and other materials except your content and third-party materials. Do not imply endorsement through our branding without permission. Published open-source, dataset and model licenses control the materials they cover. In particular, the restrictions in these Terms do not limit rights to run, modify or redistribute software covered by the [GNU Affero General Public License v3](https://www.gnu.org/licenses/agpl-3.0.en.html).

Third-party stores and services have their own applicable terms and policies. Their involvement does not remove SAPO's responsibilities under these Terms or law.

## 10. Warranties And Liability

To the extent permitted by law, the Service is provided **as is** and **as available**, without warranties of accuracy, availability, fitness for purpose, or non-infringement. To that extent, we are not liable for indirect or consequential loss, including lost profits, revenue, or data, and our total liability for claims relating to the Service is limited to the amount you paid for SAPO in the three months before the event giving rise to the claim.

These exclusions and limits do not apply where prohibited by law, including for fraud, willful misconduct, gross negligence, death or personal injury caused by negligence, or mandatory consumer or data-protection rights. Statutory guarantees and remedies, including applicable digital-content rights and Australian Consumer Law protections, remain available.

## 11. Changes And Disputes

We may change these Terms or the Service for operational, security, or legal reasons. We update the revision date and give advance notice of material changes and their effective date where required. Urgent security or legal changes may take effect sooner where lawful. Required affirmative agreement or privacy consent is obtained separately. Continued use constitutes acceptance only where lawful after appropriate notice. Changes do not remove accrued rights; you may stop using the Service, cancel renewal, and exercise applicable remedies.

Delaware law governs, subject to mandatory protections in your country of residence. You may bring claims in your local courts where required by consumer law; otherwise, the state or federal courts in Delaware have jurisdiction. Contacting support to resolve a dispute is optional and does not delay statutory deadlines or regulatory complaints. These Terms do not require arbitration or waive applicable collective or class-action rights.

## 12. Other Terms And Contact

These Terms, the applicable app license, and published licenses govern their respective subject matter. If a provision is unenforceable, the remainder continues to apply. Not enforcing a provision does not waive it. You may not transfer this agreement without our consent; we may transfer it with a business transfer, subject to law. These Terms create no third-party beneficiary rights except where the applicable app license or law provides them.

**Contact:** [support@sapo.surf](mailto:support@sapo.surf). Privacy requests follow the [Privacy Policy](/privacy-policy).

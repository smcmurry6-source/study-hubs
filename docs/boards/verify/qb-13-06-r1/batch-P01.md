# Batch P01

### R01

**Stem:** A practice confirms that a licensed hygienist is on the HHS Office of Inspector General’s active exclusion list, with no waiver. The hygienist performs two prophylaxes under an eligible dentist’s supervision. One is billed separately under the dentist’s name and the other is included in a bundled clinic fee. Under the exclusion, which prophylaxes can Medicaid pay for?

A. The bundled prophylaxis only
B. Neither prophylaxis
C. Both prophylaxes
D. The separately billed prophylaxis only

**Keyed answer:** B

**Explanation:** Medicaid cannot pay for services furnished by an excluded person, even one with an active state license. A bundled fee may obscure the individual service, but the payment bar still applies. Billing under a supervising dentist’s name also leaves the hygienist as the person who furnished the service.

**Why each option:**
- A: The payment bar extends to services included in a bundle even without a separate charge.
- B: Correct. The excluded hygienist performed both services, and the payment bar extends to both billing methods.
- C: A current license and supervision do not lift an active federal exclusion.
- D: Billing under an eligible dentist’s name does not change who performed the prophylaxis.

**Memory cue:** For federal exclusion, look at who furnished the service, even inside a bundle.

**Tags:** cc CC49; fk FK9; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- PM-5 [verified]: Medicaid cannot pay for services furnished by a person under active OIG exclusion, even under a nonexcluded dentist’s claim or as part of a bundle. OIG recommends checking the exclusion list before hiring. (Conditions: Assume confirmed identity and no waiver. An active state license does not resolve federal payment eligibility. This is not a universal ban on employment or a blanket legal mandate to screen.)
  - Updated Special Advisory Bulletin on the Effect of Exclusion from Participation in Federal Health Care Programs (Footnote 1): "health care programs are Medicare, Medicaid"
  - Updated Special Advisory Bulletin on the Effect of Exclusion from Participation in Federal Health Care Programs (p. 6, Exclusion from federal health care programs): "no Federal health care program payment may be made for any items or services furnished (1) by an excluded person"
  - Updated Special Advisory Bulletin on the Effect of Exclusion from Participation in Federal Health Care Programs (p. 6, Exclusion from federal health care programs): "other bundled payment"
  - Updated Special Advisory Bulletin on the Effect of Exclusion from Participation in Federal Health Care Programs (p. 6, Exclusion from federal health care programs): "even if the payment is made to a State agency or a person that is not excluded"
  - Updated Special Advisory Bulletin on the Effect of Exclusion from Participation in Federal Health Care Programs (p. 15, screening): "providers should check the LEIE prior to employing or contracting with persons"

### R02

**Stem:** A thief stole three powered-off laptops from a HIPAA-covered dental practice. Each contained records for a different group of patients. Laptop A had only a login password. Laptops B and C used encryption consistent with NIST SP 800-111. The thief obtained B’s decryption key. C’s key and encryption process remain secure. No breach exception applies, and the practice cannot establish a low probability of compromise for any unsecured records. Under the HIPAA Breach Notification Rule, which groups require individual notice?

A. B only
B. A only
C. A, B, and C
D. A and B only

**Keyed answer:** D

**Explanation:** Under HHS guidance, qualifying encryption protects data at rest when the decryption process and key remain secure. Notifying group A alone would overlook the stolen key that makes B’s records readable. A login password alone leaves A’s records unsecured, while C’s records remain protected.

**Why each option:**
- A: The stolen key exposes B’s records, and a login password alone does not encrypt A’s records.
- B: Both encrypted laptops may appear protected, but the thief has the key needed to read B’s records.
- C: Theft of the device alone does not trigger individual notice for C because its records remain securely encrypted.
- D: Correct. A lacks encryption and B’s key was compromised, so both groups have breaches of unsecured information requiring notice.

**Memory cue:** Check the encryption, then check who has the key.

**Tags:** cc CC47; fk FK10; cognitive level 3; difficulty 3; phase -

**Cited facts:**
- HPA-25 [verified]: Federal HIPAA breach notices concern unsecured PHI. Qualifying encryption of stored data protects it for this purpose when the decryption process and key remain secure. A login password alone on unencrypted records does not qualify. (Conditions: Consider data at rest with no other accessible copies. Loss of protection alone does not establish a reportable breach. Apply the breach assessment and exceptions separately.)
  - Guidance to Render Unsecured Protected Health Information Unusable, Unreadable, or Indecipherable to Unauthorized Individuals (Electronic PHI): "such confidential process or key that might enable decryption has not been breached"
  - Guidance to Render Unsecured Protected Health Information Unusable, Unreadable, or Indecipherable to Unauthorized Individuals (Electronic PHI): "Valid encryption processes for data at rest are consistent with NIST Special Publication 800-111"
  - Breach Notification Rule (Unsecured Protected Health Information and Guidance): "must only provide the required notifications if the breach involved unsecured protected health information"
  - Breach Notification Rule (Unsecured Protected Health Information and Guidance): "specifies encryption and destruction as the technologies and methodologies"
- HPA-16 [verified]: A breach is an impermissible acquisition, access, use or disclosure of PHI that compromises its security or privacy. Any impermissible use or disclosure is presumed to be a breach unless the covered entity shows a low probability that the PHI was compromised, based on a risk assessment of at least four factors: the nature and extent of the PHI, the unauthorized person who received it, whether it was actually acquired or viewed, and how far the risk was mitigated. Narrow exceptions include unintentional access or use by a workforce member acting in good faith and within the scope of authority that leads to no further impermissible use or disclosure. (Conditions: Federal law: HIPAA Breach Notification Rule, 45 CFR 164.402 (October 1, 2024 edition). Notification duties apply to unsecured PHI (not rendered unusable or unreadable, e.g., by encryption). The other two exceptions in the definition are an inadvertent disclosure between persons authorized to access PHI at the same entity, and a disclosure where the entity believes in good faith the recipient could not reasonably have retained the information.)
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach): "Breach means the acquisition, access, use, or disclosure of protected health information in a manner not permitted under subpart E of this part which compromises the security or privacy of the protected health information."
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, paragraph (2)): "is presumed to be a breach unless the covered entity or business associate, as applicable, demonstrates that there is a low probability that the protected health information has been compromised based on a risk assessment of at least the following factors"
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, (2)(i)): "(i) The nature and extent of the protected health information involved"
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, (2)(ii)): "(ii) The unauthorized person who used the protected health information or to whom the disclosure was made;"
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, (2)(iii)): "(iii) Whether the protected health information was actually acquired or viewed; and"
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, (2)(iv)): "(iv) The extent to which the risk to the protected health information has been mitigated."
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of breach, (1)(i)): "if such acquisition, access, or use was made in good faith and within the scope of authority and does not result in further use or disclosure"
  - 45 CFR 164.402, Definitions (breach notification) (45 CFR 164.402, definition of unsecured PHI): "Unsecured protected health information means protected health information that is not rendered unusable, unreadable, or indecipherable to unauthorized persons through the use of a technology or methodology specified by the Secretary"
- HPA-17 [verified]: After discovering a breach of unsecured PHI, a covered entity must notify each affected individual without unreasonable delay and in no case later than 60 calendar days after discovery, by first-class mail to the last known address (or e-mail if the individual agreed to electronic notice). (Conditions: Federal law: 45 CFR 164.404(b) and (d) (October 1, 2024 edition). 60 days is an outer limit, not a safe harbor: 'without unreasonable delay' comes first. A law-enforcement delay is allowed under 164.412. State breach laws may set shorter deadlines.)
  - 45 CFR 164.404, Notification to individuals (45 CFR 164.404(b)): "without unreasonable delay and in no case later than 60 calendar days after discovery of a breach."
  - 45 CFR 164.404, Notification to individuals (45 CFR 164.404(d)(1)(i)): "Written notification by first-class mail to the individual at the last known address of the individual or, if the individual agrees to electronic notice and such agreement has not been withdrawn, by electronic mail."


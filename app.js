"use strict";
/* ============================================================
   LEXFORGE: THE JURISVERSE — v2 (Lessons 1–15, leaderboard, daily challenge)
   Plain HTML/CSS/JS. No frameworks, no CDNs, works offline.
   Quicksilverr: read top-to-bottom. DATA first, then STATE,
   then SCREENS (render functions), then GAME LOGIC.
   ============================================================ */

/* ---------- DATA: ranks, skills, locations ---------- */
const RANKS = [
  {xp:0,name:"Legal Initiate"},{xp:150,name:"Junior Scholar"},
  {xp:400,name:"Legal Analyst"},{xp:800,name:"Associate Advocate"},
  {xp:1400,name:"Senior Advocate"},{xp:2200,name:"Master Jurist"},
  {xp:3200,name:"Supreme Strategist"}
];
const SKILLS = ["Legal Knowledge","Legal Reasoning","Legal Writing","Advocacy","Research","Examination Excellence"];
const LOCATIONS = [
  {id:"academy",icon:"🏛️",name:"The Academy",purpose:"Foundational lessons & terminology",desc:"Nexus Academy of Jurisprudence. Start here: what a contract is, and why courts enforce some promises but not others."},
  {id:"archive",icon:"📚",name:"The Judicial Archive",purpose:"Case law, ratio & obiter",desc:"A holographic library of judgments. Hunt the holding, separate ratio decidendi from obiter dicta."},
  {id:"observatory",icon:"🔭",name:"The Statute Observatory",purpose:"Legislation & interpretation",desc:"Orbit Ghana's statutes. Read sections closely — one word ('may' vs 'shall') can change the answer."},
  {id:"moot",icon:"🎙️",name:"The Moot Court Arena",purpose:"Advocacy before simulated judges",desc:"Argue, get interrupted, recover. Simulated judges only — not real legal professionals."},
  {id:"chambers",icon:"💼",name:"The Chambers",purpose:"Clients, opinions & drafting",desc:"Fictional clients walk in with messy facts. Interview, spot issues, advise in structure."},
  {id:"citadel",icon:"🏰",name:"The Examination Citadel",purpose:"Timed exams & AIRAC",desc:"Countdown clocks and marking rubrics. Train the answer-writing muscle examiners reward."},
  {id:"ethics",icon:"🧭",name:"The Ethics Institute",purpose:"Professional responsibility",desc:"Confidentiality, conflicts and integrity dilemmas with no easy button."},
  {id:"tribunal",icon:"👑",name:"The Tribunal of Champions",purpose:"Boss-level multi-issue problems",desc:"Advanced combined problems. Ghana statute vs English common law — choose correctly or fall."}
];

/* ---------- DATA: Contract Forge 150-lesson architecture ----------
   Ranges follow the 150-lesson syllabus. Lessons 1–15 are
   playable in v2; the rest are honestly labelled locked. */
const CHAPTERS = [
  {range:[1,8],title:"Ch 1 · Nature & Essence of Contract"},
  {range:[9,28],title:"Ch 2 · Offer & Acceptance"},
  {range:[29,35],title:"Ch 3 · Intention to Create Legal Relations"},
  {range:[36,44],title:"Ch 4 · Capacity"},
  {range:[45,56],title:"Ch 5 · Consideration (incl. Act 25 ss.8–10)"},
  {range:[57,70],title:"Ch 6 · Terms of the Contract"},
  {range:[71,77],title:"Ch 7 · Privity & Third Parties (Act 25 ss.5–6A)"},
  {range:[78,85],title:"Ch 8 · Mistake"},
  {range:[86,93],title:"Ch 9 · Misrepresentation"},
  {range:[94,99],title:"Ch 10 · Duress & Undue Influence"},
  {range:[100,106],title:"Ch 11 · Illegality"},
  {range:[107,114],title:"Ch 12 · Discharge & Frustration (Act 25 ss.1–4)"},
  {range:[115,123],title:"Ch 13 · Remedies"},
  {range:[124,150],title:"Mastery Phase · AIRAC labs, essays, timed mocks"}
];

/* ---------- DATA: Lessons 1–15 (playable) ---------- */
const LESSONS = [
 {id:1,title:"Why Contract Law Exists",topic:"Nature of contract",skill:"Legal Knowledge",xp:40,
  body:["A contract is an agreement the law will enforce. Not every promise qualifies: your friend promising you a free lunch is a social promise; a shop agreeing to supply 100 bags of cement for a deposit is a bargain courts protect.",
        "Why enforce bargains? Trade runs on trust that promises will be kept — delivery, credit, rent, employment. Contract law gives that trust teeth: if one side breaks the deal, the other can claim a remedy.",
        "Formation checklist (memorise this): offer + acceptance + consideration + intention to create legal relations + capacity + certainty. Missing one usually means no contract."],
  check:{q:"Ama promises her cousin GH₵500 as a birthday gift, then refuses. Best analysis?",
    options:["Contract — a promise is a promise","Likely no contract — no consideration and probably no intention to create legal relations","Contract, but only if written","No contract because gifts are illegal"],
    answer:1,explain:"A gratuitous family promise normally lacks consideration and legal intention. Writing alone does not fix that, and gifts are not illegal."},
  source:"General common-law formation principles as taught in Ghana; see Dowuona-Hammond, The Law of Contract in Ghana (2011), Ch 1."},
 {id:2,title:"Offer: A Promise Ready to Be Accepted",topic:"Offer",skill:"Legal Knowledge",xp:40,
  body:["An offer is a clear statement of willingness to contract on stated terms, capable of acceptance without further negotiation. 'I will sell you my phone for GH₵800, yes or no?' is an offer.",
        "Carlill v Carbolic Smoke Ball Co (English Court of Appeal, 1893): an advertisement offering £100 to anyone who used the product as directed and still caught flu was a unilateral offer to the world. Mrs Carlill accepted by performing the conditions — and won.",
        "Exam trap: vague statements ('maybe GH₵800-ish, let's talk') are negotiations, not offers. Certainty matters."],
  check:{q:"'I might sell my laptop for around GH₵2,000 if I feel like it next month.' This is…",
    options:["A valid offer","Too vague/uncertain to be an offer","Acceptance","Consideration"],
    answer:1,explain:"'Might', 'around' and 'if I feel like it' show no firm commitment on certain terms — negotiation, not offer."},
  source:"Carlill v Carbolic Smoke Ball Co [1893] 1 QB 256 (persuasive in Ghana as common-law authority)."},
 {id:3,title:"Invitation to Treat: Come and Make Me an Offer",topic:"Invitation to treat",skill:"Legal Reasoning",xp:40,
  body:["An invitation to treat invites others to make offers. Shop displays, price tags, most advertisements and auctioneers calling for bids are invitations — the customer makes the offer at the till.",
        "Pharmaceutical Society v Boots Cash Chemists (1953): goods on self-service shelves were an invitation to treat; the offer happened at the cash desk, where the pharmacist could supervise.",
        "Fisher v Bell (1961): a flick knife displayed in a shop window with a price was an invitation to treat, not an 'offer for sale' under the statute in that case.",
        "Why it matters: the shop is generally not bound to sell at the displayed price — your offer can be refused (though consumer-protection and pricing rules may still bite in real life)."],
  check:{q:"A phone in a shop window is tagged GH₵1,500 (should have been GH₵2,500). At the till the shop refuses GH₵1,500. Contract position?",
    options:["Shop must sell — display is an offer","Display is an invitation to treat; customer offers at till, shop may refuse","Customer must buy at GH₵2,500","Automatic contract at GH₵2,000 average"],
    answer:1,explain:"Boots/Fisher v Bell principle: display invites offers. No contract until the shop accepts the customer's offer."},
  source:"Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953] 1 QB 401; Fisher v Bell [1961] 1 QB 394 (persuasive common-law authorities)."},
 {id:4,title:"Acceptance & Counter-Offers",topic:"Acceptance",skill:"Legal Reasoning",xp:40,
  body:["Acceptance must be unqualified agreement to the offer's exact terms, communicated to the offeror (silence alone is generally not acceptance).",
        "Hyde v Wrench (1840): Wrench offered to sell a farm for £1,000. Hyde replied offering £950. That counter-offer destroyed the original offer — Hyde could not later 'accept' £1,000.",
        "Distinguish a counter-offer (kills the offer) from a mere enquiry ('would you consider £950?' may leave the original offer alive). Wording decides."],
  check:{q:"Seller: 'GH₵1,000.' Buyer: 'GH₵900 and we have a deal.' Seller refuses. Buyer: 'Fine, GH₵1,000.' Result?",
    options:["Contract at GH₵1,000 — buyer accepted","No contract — the GH₵900 counter-offer destroyed the original offer (Hyde v Wrench)","Contract at GH₵950","Contract because buyer spoke last"],
    answer:1,explain:"Counter-offer = rejection + new offer. The original GH₵1,000 offer no longer exists to accept."},
  source:"Hyde v Wrench (1840) 3 Beav 334 (persuasive common-law authority)."},
 {id:5,title:"Consideration — and Ghana's Act 25 Reforms",topic:"Consideration",skill:"Legal Knowledge",xp:50,
  body:["Consideration is something of legal value exchanged for a promise: a benefit to one side or a detriment to the other. Courts check it exists and is sufficient (real), not that it is adequate (equal value).",
        "Ghana departs from English common law here. Contracts Act 1960 (Act 25): s.8(1) a promise to keep an offer open for a stated time is binding even without consideration; s.8(2) a promise to waive a debt/part-debt is binding without consideration (so the English Foakes v Beer part-payment rule does not apply unmodified in Ghana); s.9 performing an existing legal duty MAY be sufficient consideration; s.10 consideration need not move from the promisee.",
        "Exam gold: state the English rule, then the Ghana modification, then apply. That two-step is where distinction marks hide."],
  check:{q:"Debtor owes GH₵1,000. Creditor agrees in clear terms to accept GH₵600 in full settlement. Debtor pays GH₵600. Creditor sues for GH₵400 in Ghana. Best answer?",
    options:["Creditor wins — Foakes v Beer applies fully","Creditor likely loses — Act 25 s.8(2) makes the waiver binding without fresh consideration","Debtor must pay GH₵200 extra","No contract ever existed"],
    answer:1,explain:"Act 25 s.8(2) displaces the English part-payment rule in Ghana. Always flag the statute."},
  source:"Contracts Act 1960 (Act 25), ss.8–10 (Ghana). English contrast: Foakes v Beer (1884) 9 App Cas 605."}
,
 {id:6,title:"Terms: Condition, Warranty & Innominate",topic:"Terms",skill:"Legal Knowledge",xp:50,
  body:["A term is a promise inside the contract. A condition is a vital term — breach lets the innocent party terminate and claim damages. A warranty is minor — damages only, contract continues.",
        "Innominate (intermediate) terms sit between: remedy depends on how serious the breach's consequences are (Hongkong Fir Shipping v Kawasaki, 1962).",
        "Distinguish terms from mere representations (statements inducing the contract). Intention, importance, timing, expertise and writing help classify."],
  check:{q:"A singer hired for a wedding fails to appear. The term is likely…",
    options:["A warranty — damages only","A condition — the heart of the bargain; termination + damages","A representation","No term at all"],
    answer:1,explain:"Performance was the essence. Breach of condition permits termination and damages."},
  source:"Hongkong Fir Shipping Co v Kawasaki Kisen Kaisha [1962] 2 QB 26 (persuasive); general common-law classification taught in Ghana."},
 {id:7,title:"Implied Terms & Exclusion Clauses",topic:"Terms",skill:"Legal Reasoning",xp:50,
  body:["Terms may be implied by custom, by courts (business efficacy / officious bystander), or by statute. Ghana's Sale of Goods Act 1962 (Act 137) implies protections on description, sample, quality and fitness (ss.11–13).",
        "Exclusion clauses try to limit liability. Courts construe them strictly (contra proferentem — against the party relying on them) and they must be properly incorporated by signature, notice or course of dealing.",
        "Exam move: incorporation first, interpretation second, statute third."],
  check:{q:"A tiny sign behind the counter, seen only after payment, says 'no liability for anything'. Best argument?",
    options:["Binding — signs always bind","Possibly not incorporated: reasonable notice must come before/at contracting","Binding because it is written","Criminal"],
    answer:1,explain:"Notice after the contract is too late. Incorporation timing is decisive."},
  source:"Sale of Goods Act 1962 (Act 137), ss.11–13 (Ghana); incorporation principles from common law."},
 {id:8,title:"Privity & Third Parties — Act 25 ss.5–6A",topic:"Privity",skill:"Legal Knowledge",xp:60,
  body:["English privity: only parties to a contract can sue/be sued on it (Tweddle v Atkinson; Dunlop v Selfridge). A stranger generally cannot enforce a benefit promised for them.",
        "Ghana reform: Contracts Act 1960 (Act 25) ss.5–6A give third parties enforceable rights in defined situations where a contract confers a benefit on them — do not apply English privity unmodified in Ghana.",
        "Workarounds also exist: agency, assignment (Act 25 s.7), trusts, collateral contracts. Always check the statute first."],
  check:{q:"A contracts with B: B will pay GH₵5,000 to A's daughter C. B refuses. In Ghana, C's position?",
    options:["Hopeless — Tweddle ends it","Argue Act 25 ss.5–6A third-party rights; English privity is modified in Ghana","C must be 21","Only A can ever sue, statute irrelevant"],
    answer:1,explain:"Flag the Ghana statutory modification before citing English privity."},
  source:"Contracts Act 1960 (Act 25), ss.5–7 (Ghana); contrast Tweddle v Atkinson (1861), Dunlop v Selfridge [1915] AC 847."},
 {id:9,title:"Mistake: When Agreement Is an Illusion",topic:"Mistake",skill:"Legal Reasoning",xp:50,
  body:["Common mistake: both parties share a fundamental false assumption (e.g. subject matter already destroyed) — contract may be void. Mutual mistake: parties at cross-purposes. Unilateral mistake: one party mistaken, other knows/ought to know.",
        "Raffles v Wichelhaus (1864): two ships named Peerless — no consensus, no contract. Smith v Hughes: mistake about quality usually does not void; objective agreement matters.",
        "Mistake is narrow. Courts protect bargains; disappointment is not mistake."],
  check:{q:"Both parties contract to sell a specific car, unknown to both already destroyed by fire. Likely…",
    options:["Valid, buyer must pay","Void for common mistake — subject matter does not exist","Voidable for duress","Illegal"],
    answer:1,explain:"Fundamental common mistake as to existence can void the contract."},
  source:"Raffles v Wichelhaus (1864) 2 H&C 906; Smith v Hughes (1871) LR 6 QB 597 (persuasive common-law authorities)."},
 {id:10,title:"Misrepresentation & Rescission",topic:"Misrepresentation",skill:"Legal Knowledge",xp:50,
  body:["Misrepresentation = a false statement of fact that induces the contract. It may be fraudulent, negligent or innocent. Main remedy: rescission (unwind the contract) plus possible damages depending on type.",
        "Silence is generally not misrepresentation, with exceptions (half-truths, changed circumstances, utmost good faith contracts). Opinion is not fact — unless the speaker has special knowledge.",
        "Bars to rescission: affirmation, lapse of time, third-party rights, impossibility of restitution."],
  check:{q:"Seller falsely states a used car's mileage, buyer relies and buys. Primary remedy to seek?",
    options:["Specific performance","Rescission (and damages depending on type)","Nothing — buyer beware always","Imprisonment"],
    answer:1,explain:"False fact + inducement → rescission; damages depend on fraud/negligence/innocence."},
  source:"General common-law/equitable misrepresentation principles taught in Ghana; check lecturer's position on statutory overlays."},
 {id:11,title:"Duress & Undue Influence",topic:"Duress & undue influence",skill:"Legal Reasoning",xp:50,
  body:["Duress: illegitimate pressure (threats to person, goods, or economic duress) that vitiates consent — contract voidable. Lawful pressure (threatening to sue on a genuine claim) is usually not duress.",
        "Undue influence: abuse of a relationship of trust/dominance (e.g. solicitor-client, parent-child presumptions; actual influence proved in other cases). Independent advice can rebut.",
        "Both protect free consent. Remedy focus: rescission, subject to bars."],
  check:{q:"'Sign this transfer or I will burn your shop tonight.' Signed. Contract is…",
    options:["Fully binding","Voidable for duress — illegitimate threat","Void for mistake","A gift"],
    answer:1,explain:"Threat to property/person = classic duress; consent not free."},
  source:"Common-law/equitable duress and undue influence principles; apply Ghana court approach where available."},
 {id:12,title:"Illegality: Contracts the Law Won't Touch",topic:"Illegality",skill:"Legal Knowledge",xp:50,
  body:["Contracts illegal by statute or common law/public policy may be unenforceable: e.g. contracts to commit crimes, defraud revenue, or unreasonably restrain trade.",
        "Courts ask: what does the statute intend? How serious/central is the illegality? Would enforcement harm public policy? Severance may save lawful parts in some cases.",
        "Restraint of trade: reasonable restraints protecting legitimate interests may stand; unreasonable ones fall."],
  check:{q:"A contract to smuggle goods past customs. A court will generally…",
    options:["Enforce it","Refuse enforcement — illegal object/public policy","Award double damages","Rewrite it"],
    answer:1,explain:"Courts will not assist an illegal bargain."},
  source:"Common-law illegality/public policy principles; always check the specific Ghana statute involved."},
 {id:13,title:"Discharge & Frustration — Act 25 ss.1–4",topic:"Discharge",skill:"Legal Knowledge",xp:60,
  body:["Contracts end by performance, agreement, breach (termination), or frustration: a supervening event, without fault, making performance impossible/radically different (Taylor v Caldwell — hall destroyed by fire).",
        "Ghana: Contracts Act 1960 (Act 25) ss.1–4 govern frustration consequences — money paid/benefits conferred are adjusted under the statute rather than left to harsh common-law loss-lies-where-it-falls rules.",
        "Mere hardship, price rises or a bad bargain do NOT frustrate. Self-induced frustration is no excuse."],
  check:{q:"A hall hired for a concert burns down before the event, neither party at fault. Analysis?",
    options:["Hirer must still pay in full always","Frustration likely (Taylor v Caldwell); Act 25 ss.1–4 adjust money/benefits","Breach by hirer","Duress"],
    answer:1,explain:"Destruction of subject matter frustrates; Ghana statute governs consequences."},
  source:"Contracts Act 1960 (Act 25), ss.1–4 (Ghana); Taylor v Caldwell (1863) 3 B&S 826 (persuasive)."},
 {id:14,title:"Remedies: Damages & Beyond",topic:"Remedies",skill:"Legal Writing",xp:60,
  body:["Damages compensate loss caused by breach: expectation loss (put claimant where performance would have), subject to causation, remoteness (Hadley v Baxendale — loss arising naturally or in parties' contemplation) and mitigation.",
        "Equitable remedies: specific performance (unique goods/land, discretionary), injunction, rescission. Liquidated damages clauses: genuine pre-estimate may stand; penalties may not.",
        "Exam order: breach → causation → remoteness → mitigation → quantum → equitable alternatives."],
  check:{q:"A supplier's late delivery causes ordinary lost profits, foreseeable by both. Damages?",
    options:["Never for profit","Recoverable if causation/remoteness/mitigation satisfied (Hadley v Baxendale)","Automatic triple","Only if written"],
    answer:1,explain:"Foreseeable expectation loss is the core damages claim."},
  source:"Hadley v Baxendale (1854) 9 Ex 341 (persuasive); Ghana courts apply remoteness/mitigation principles."},
 {id:15,title:"EXAM BOSS: Formation to Remedies",topic:"Exam boss",skill:"Examination Excellence",xp:100,
  body:["Cumulative boss lesson. One problem, many doctrines: formation, terms, privity (Act 25 ss.5–6A), misrepresentation, frustration (ss.1–4), remedies.",
        "Method: AIRAC per issue. English rule → Ghana modification → application → conclusion. Allocate minutes by marks; do not retell facts.",
        "Pass this check to prove the first 15-lesson arc is exam-ready."],
  check:{q:"Best structure for a multi-issue Ghana contract problem?",
    options:["Retell facts, one conclusion","AIRAC per issue, flagging Act 25 modifications, remedies at the end","English law only","List every case you know"],
    answer:1,explain:"Issue-by-issue AIRAC with Ghana statute flags is distinction structure."},
  source:"Cumulative: Act 25 ss.1–10; formation/terms/vitiating factors/remedies common law as modified in Ghana."}

];

/* ---------- DATA: Missions ----------
   step = one decision point. answer = index of correct option.
   Every scenario is FICTIONAL; authorities named are real. */
const MISSIONS = [
 {id:"detective-cement",loc:"chambers",mode:"Legal Detective",title:"The Vanishing Cement",topic:"Formation",skill:"Legal Reasoning",xp:60,
  story:"FICTIONAL: Kofi's building shop agrees to supply Ama 100 bags of cement. Ama pays a GH₵2,000 deposit. On delivery day the shop says 'prices went up, deal cancelled' and keeps the deposit.",
  hints:["Run the formation checklist from Lesson 1.","Was there offer, acceptance and consideration (the deposit)?","A binding bargain + refusal to perform = breach. What remedy restores Ama?"],
  steps:[
   {q:"First issue to identify?",options:["Whether a binding contract was formed","Whether cement is fashionable","Whether Ama is a nice person","Criminal theft only"],answer:0,explain:"Formation first, breach second. No contract = no breach claim."},
   {q:"The deposit is legally…",options:["A gift","Consideration supporting the shop's promise","Irrelevant","A fine"],answer:1,explain:"Money paid in exchange for the supply promise is classic consideration."},
   {q:"Shop refuses delivery. Best characterisation?",options:["Lawful cancellation because prices rose","Breach of contract; Ama can claim return of deposit and/or damages","Ama must pay more automatically","No remedy exists"],answer:1,explain:"Price rises do not cancel a fixed bargain. Refusal to perform is breach; remedies follow."}]},
 {id:"hunter-carlill",loc:"archive",mode:"Case Law Hunter",title:"Ratio Hunt: Carlill",topic:"Offer",skill:"Research",xp:60,
  story:"Archive file: Carlill v Carbolic Smoke Ball Co [1893] 1 QB 256. The company advertised £100 to anyone who used its smoke ball as directed and still caught influenza. Mrs Carlill did, caught flu, and sued.",
  hints:["Ratio = the legal reason necessary for the decision.","Was the advert an offer or mere puff/invitation?","Performance of conditions = acceptance of a unilateral offer."],
  steps:[
   {q:"The ratio decidendi is…",options:["Smoke balls cure flu","A sufficiently clear advertisement can be a unilateral offer to the world, accepted by performing its conditions","Advertisements are never binding","Mrs Carlill was lucky"],answer:1,explain:"That proposition was necessary to decide for Mrs Carlill — that makes it ratio, not obiter."},
   {q:"A judge's side comment about advertising morality, not needed for the result, would be…",options:["Ratio decidendi","Obiter dictum (persuasive at most)","A statute","Binding on all courts"],answer:1,explain:"Obiter = said in passing, not necessary to the decision."},
   {q:"In a Ghana exam, Carlill is best described as…",options:["Binding Ghana Supreme Court authority","Persuasive English common-law authority, applied unless Ghana law differs","Irrelevant foreign law","A Ghana statute"],answer:1,explain:"English decisions are persuasive in Ghana; Ghana statute/Supreme Court decisions prevail."}]},
 {id:"hunter-boots",loc:"archive",mode:"Case Law Hunter",title:"Distinguish: Boots vs Carlill",topic:"Invitation to treat",skill:"Research",xp:60,
  story:"Two archive files: Boots (self-service shelf display = invitation to treat) and Carlill (clear reward advertisement = unilateral offer). A Ghana shop displays a TV at GH₵3,000; a customer demands it at that price after a pricing error.",
  hints:["Ask: who makes the offer, and when?","Shelf display vs reward promise — different legal animals.","Carlill had clear conditions + deposit showing seriousness."],
  steps:[
   {q:"The TV display is closest to…",options:["Carlill — binding offer","Boots — invitation to treat","Acceptance","Consideration"],answer:1,explain:"Ordinary displays invite customers to offer at the till (Boots; Fisher v Bell)."},
   {q:"What made Carlill different?",options:["It was older","Clear promise of reward on stated conditions, showing intention to be bound","It involved medicine","The amount was small"],answer:1,explain:"Certainty + manifested intention to be bound turned the advert into an offer."},
   {q:"Best exam sentence?",options:["All adverts are offers","Displays are generally invitations to treat (Boots), unless clear terms show a unilateral offer (Carlill)","Shops must always honour tags","Customers set prices"],answer:1,explain:"State rule + exception + authorities. That is distinction structure."}]},
 {id:"statute-act25",loc:"observatory",mode:"Statute Master",title:"Observatory: Act 25 s.8–10",topic:"Consideration",skill:"Legal Knowledge",xp:70,
  story:"Statute file: Contracts Act 1960 (Act 25), Ghana. s.8(1) promise to keep offer open; s.8(2) waiver of debt; s.9 existing duty MAY be consideration; s.10 consideration need not move from promisee.",
  hints:["Ghana modified English consideration law — that is the point.","'May' in s.9 is discretionary, not automatic.","s.10 kills the 'consideration must move from promisee' trap."],
  steps:[
   {q:"'I will keep my offer open until Friday' — no payment for the promise. In Ghana?",options:["Never binding (English rule)","Binding under Act 25 s.8(1) despite no consideration","Binding only if notarised","A crime"],answer:1,explain:"s.8(1) is a deliberate Ghana departure from the English position."},
   {q:"Performing an existing legal duty as consideration under s.9…",options:["Always sufficient","Never sufficient","MAY be sufficient — court assesses, public policy/duress still matter","Only for police"],answer:2,explain:"'May' matters. Do not overstate s.9 in an exam."},
   {q:"Under s.10, consideration…",options:["Must move from the promisee","Need not move from the promisee","Is abolished","Must be cash"],answer:1,explain:"s.10 removes that English requirement in Ghana."}]},
 {id:"statute-constitution",loc:"observatory",mode:"Statute Master",title:"Observatory: Constitution Article 1",topic:"Constitutional supremacy",skill:"Legal Knowledge",xp:60,
  story:"Statute file: 1992 Constitution of Ghana, Article 1. Sovereignty resides in the people; the Constitution is the supreme law; any inconsistent law is void to the extent of the inconsistency.",
  hints:["Who holds sovereignty — Parliament or the people?","'To the extent of the inconsistency' = partial voidness.","Ghana = constitutional supremacy, not UK parliamentary sovereignty."],
  steps:[
   {q:"Under Article 1(1), sovereignty resides in…",options:["Parliament","The President","The people of Ghana","The courts"],answer:2,explain:"Power is exercised in the people's name, within constitutional limits."},
   {q:"A statute conflicts partly with the Constitution. Result?",options:["Whole statute automatically void","Void to the extent of the inconsistency","Constitution yields","Nothing happens"],answer:1,explain:"Article 1(2) voids only the inconsistent extent."},
   {q:"Best exam contrast?",options:["Ghana follows UK parliamentary sovereignty","Ghana has constitutional supremacy; even Parliament is bound by the Constitution","Constitutions are advisory","Courts make the Constitution"],answer:1,explain:"That sentence earns marks in SOL 105 and Ghana Legal System."}]},
 {id:"detective-hyde",loc:"academy",mode:"Legal Detective",title:"Counter-Offer Trap",topic:"Acceptance",skill:"Legal Reasoning",xp:60,
  story:"FICTIONAL: Efua offers her motorbike for GH₵6,000. Yaw replies: 'GH₵5,000, final.' Efua says no. Yaw then says: 'Okay, GH₵6,000, I accept your offer.' Efua has already sold it to someone else.",
  hints:["Hyde v Wrench is your authority.","Counter-offer destroys original offer.","Enquiry vs counter-offer — Yaw said 'final'."],
  steps:[
   {q:"Yaw's 'GH₵5,000, final' was…",options:["Acceptance","A counter-offer rejecting the GH₵6,000 offer","Consideration","A statute"],answer:1,explain:"New price + 'final' = counter-offer, not enquiry."},
   {q:"Can Yaw later accept GH₵6,000?",options:["Yes, original offer waits forever","No — counter-offer destroyed it (Hyde v Wrench)","Yes if he pays cash","Only on Fridays"],answer:1,explain:"Nothing left to accept. Efua was free to sell elsewhere."},
   {q:"If Yaw had asked 'Would you consider GH₵5,000?' instead?",options:["Same result automatically","Possibly a mere enquiry, leaving original offer alive — wording decides","Creates a contract at GH₵5,500","Illegal"],answer:1,explain:"Enquiries may not kill the offer. Examiners love this distinction."}]},
 {id:"moot-offer",loc:"moot",mode:"Moot Court",title:"Moot: The Shop Window",topic:"Invitation to treat",skill:"Advocacy",xp:80,
  story:"SIMULATION: You act for a shop. Opposing counsel argues the window price tag was an offer your client must honour. The simulated judge interrupts: 'Counsel, if display is an offer, can a shop refuse a customer for any reason?'",
  hints:["Answer the judge directly, then return to your structure.","Boots + Fisher v Bell are your shields.","Concede the Carlill exception before opponent uses it."],
  steps:[
   {q:"Best response to the judge?",options:["Ignore the question","'My Lord, that is precisely why display is an invitation to treat: the shop accepts or refuses the customer's offer at the till — Boots.'","'Prices are whatever we say.'","Sit down"],answer:1,explain:"Direct answer + authority + return to submission = advocacy marks."},
   {q:"Opponent cites Carlill. Your reply?",options:["Carlill is fake","Distinguish: Carlill was a clear unilateral reward promise; a price tag invites offers","Carlill overrules Boots in Ghana","Change topic"],answer:1,explain:"Distinguishing beats denying. Show why the cases differ."},
   {q:"Strong closing line?",options:["We win because we are a shop","No offer, no acceptance, no contract — the claim fails at formation","The customer is rude","Please hurry"],answer:1,explain:"Formation structure in one sentence. Judges remember clarity."}]},
 {id:"client-interview",loc:"chambers",mode:"Client Simulator",title:"Client: The Unpaid Supplier",topic:"Formation",skill:"Legal Reasoning",xp:70,
  story:"FICTIONAL CLIENT: 'I supplied goods to a restaurant for 3 months. They paid twice, now they say there was never a contract because nothing was signed.'",
  hints:["Contracts can be oral — conduct matters.","Ask about orders, invoices, payments, messages.","Part performance/payment evidences agreement."],
  steps:[
   {q:"First question to ask?",options:["'Why no signature? Case closed.'","'Show me orders, invoices, delivery notes and payment records.'","'Do you like the restaurant?'","'Pay me first, no questions.'"],answer:1,explain:"Evidence of agreement by conduct is everything here."},
   {q:"No signed document means…",options:["Automatically no contract","Contract may still exist orally/by conduct, unless a formality rule applies","Supplier must refund","Restaurant owns the goods free"],answer:1,explain:"Most contracts need no writing. Check specific formality exceptions, don't assume."},
   {q:"Two past payments help because they…",options:["Prove the restaurant is rich","Evidence a course of dealing/agreement on terms","Create a criminal case","Replace consideration"],answer:1,explain:"Conduct evidencing agreement strengthens formation + terms."}]},
 {id:"ethics-conflict",loc:"ethics",mode:"Ethics Challenge",title:"The Two Clients",topic:"Ethics",skill:"Legal Reasoning",xp:70,
  story:"FICTIONAL DILEMMA: You advise a buyer in a land dispute. The seller — who once confided sensitive information to you — now asks you to act for them too, offering double fees.",
  hints:["Confidentiality + conflict of interest.","Double fees do not cure a conflict.","Duties to client and court outrank income."],
  steps:[
   {q:"Correct approach?",options:["Act for both, charge double","Decline the conflicting retainer; protect the former client's confidential information","Tell the buyer the seller's secrets","Act secretly for the seller"],answer:1,explain:"Conflict + confidentiality bar acting. Integrity is the reward here."},
   {q:"The seller's old confidential information…",options:["Can be used if helpful","Must remain confidential","Belongs to whoever pays most","Expires after a week"],answer:1,explain:"Confidentiality survives the retainer."},
   {q:"If unsure about professional rules, you should…",options:["Guess","Check applicable professional conduct rules / seek senior guidance before acting","Ask the opponent","Post online"],answer:1,explain:"Verify standards; never improvise ethics."}]},
 {id:"negotiation-debt",loc:"chambers",mode:"Negotiation Lab",title:"Settle or Sue?",topic:"Consideration",skill:"Advocacy",xp:70,
  story:"FICTIONAL: A debtor owes GH₵10,000, can pay GH₵7,000 now, or risk insolvency. Your client wants certainty. Ghana law: Act 25 s.8(2) on waiver of part-debt.",
  hints:["Commercial certainty vs legal maximum.","s.8(2) makes a clear waiver binding in Ghana.","Record the settlement clearly in writing."],
  steps:[
   {q:"Best negotiation advice?",options:["Reject everything, always sue","Consider GH₵7,000 now if insolvency risk is real; record full-and-final settlement clearly","Accept verbally, no record","Threaten unlawfully"],answer:1,explain:"Risk-adjusted settlement + clear record = professional advice."},
   {q:"If client clearly waives the GH₵3,000 balance and debtor pays GH₵7,000, Ghana position?",options:["Waiver void for no consideration","Waiver binding under Act 25 s.8(2)","Debtor owes GH₵13,000","Court must approve all settlements"],answer:1,explain:"Again: Ghana statute beats the English Foakes v Beer instinct."},
   {q:"Why write it down if oral agreements can bind?",options:["Writing is always legally required","Evidence: proves terms, amount and full-and-final intent","Decoration","To waste time"],answer:1,explain:"Proof wins disputes. Writing is evidence even when not a formality."}]},
 {id:"tribunal-boss",loc:"tribunal",mode:"Tribunal Boss",title:"BOSS: Ghana vs England",topic:"Consideration",skill:"Examination Excellence",xp:120,
  story:"BOSS PROBLEM (FICTIONAL): (1) A promises to keep an offer open till Monday, unpaid. (2) B accepts part-payment in full settlement. (3) C performs an existing duty for a bonus promise. Opponent cites only English law.",
  hints:["Act 25 ss.8–9 decide all three limbs.","State English rule, then Ghana modification, then apply.","s.9 says MAY — argue factors, don't assert automatic."],
  steps:[
   {q:"Limb 1 (keep offer open, unpaid) in Ghana?",options:["Unbinding — no consideration","Binding — Act 25 s.8(1)","Binding only in England","Void for uncertainty"],answer:1,explain:"s.8(1) Ghana departure. Opponent's English-only argument fails."},
   {q:"Limb 2 (part-payment settlement)?",options:["Foakes v Beer: balance still due","Act 25 s.8(2): clear waiver binding","Debtor pays double","No analysis needed"],answer:1,explain:"Second Ghana departure. Pattern recognition wins boss fights."},
   {q:"Limb 3 (existing duty + bonus)?",options:["Automatically good consideration","Automatically bad","Act 25 s.9: MAY be sufficient — assess public policy/duress/practical benefit","Illegal per se"],answer:2,explain:"Nuance is the boss mechanic. 'May' requires argument."},
   {q:"Winning exam structure?",options:["English law only","Issue → English rule → Ghana modification → application → conclusion, per limb","Story retelling","One-line answer"],answer:1,explain:"AIRAC per issue, Ghana statute flagged. Distinction structure."}]}
,
 {id:"detective-terms",loc:"chambers",mode:"Legal Detective",title:"Condition or Warranty?",topic:"Terms",skill:"Legal Reasoning",xp:70,
  story:"FICTIONAL: A bakery orders a custom oven 'delivered by 1 December for Christmas trade'. It arrives 20 December. The bakery wants to reject it and buy elsewhere.",
  hints:["Was time of the essence?","Condition vs warranty decides termination.","Christmas trade purpose was made known."],
  steps:[
   {q:"Delivery date here is likely…",options:["A minor warranty","A condition — time was of the essence for Christmas trade","A representation","Irrelevant"],answer:1,explain:"Known seasonal purpose makes timely delivery vital."},
   {q:"If condition breached, bakery may…",options:["Only claim damages","Terminate/reject and claim damages","Pay extra","Do nothing"],answer:1,explain:"Breach of condition permits termination + damages."},
   {q:"If it were only a warranty…",options:["Terminate freely","Damages only, contract continues","Contract void","Criminal liability"],answer:1,explain:"Warranty breach does not end the contract."}]},
 {id:"statute-privity",loc:"observatory",mode:"Statute Master",title:"Observatory: Act 25 ss.5–6A Privity",topic:"Privity",skill:"Legal Knowledge",xp:80,
  story:"Statute file: Contracts Act 1960 (Act 25) ss.5–6A (third-party rights) and s.7 (assignment). English contrast: Tweddle v Atkinson, Dunlop v Selfridge.",
  hints:["Ghana modified privity — statute first.","Assignment transfers rights; delegation is different.","Check who the benefit was intended for."],
  steps:[
   {q:"Third party clearly intended to benefit. Ghana approach?",options:["English privity bars all","Argue enforceable rights under Act 25 ss.5–6A","Only criminal remedy","Benefit is a gift automatically"],answer:1,explain:"Statutory modification is the exam point."},
   {q:"Assignment under s.7 generally transfers…",options:["Contractual burdens freely","Benefits/rights (choses in action), not burdens without novation","Criminal liability","Land title automatically"],answer:1,explain:"Rights assignable; burdens need novation/consent."},
   {q:"Best exam sentence?",options:["Privity is absolute","English privity (Tweddle/Dunlop) is modified in Ghana by Act 25 ss.5–6A","Third parties always win","Statutes never matter"],answer:1,explain:"Rule + Ghana modification + application."}]},
 {id:"moot-frustration",loc:"moot",mode:"Moot Court",title:"Moot: The Burnt Hall",topic:"Discharge",skill:"Advocacy",xp:90,
  story:"SIMULATION: You act for a promoter who paid a deposit for a hall destroyed by fire before the concert. Opponent: 'A contract is a contract — pay the balance.' Judge: 'Counsel, what does Act 25 say?'",
  hints:["Taylor v Caldwell + Act 25 ss.1–4.","No fault, subject matter destroyed.","Statute adjusts money/benefits."],
  steps:[
   {q:"Answer to the judge?",options:["Ignore Act 25","'My Lord, frustration discharges the contract; Act 25 ss.1–4 govern adjustment of money paid and benefits conferred.'","'Fire is unfair.'","Sit down"],answer:1,explain:"Authority + statute + consequence in one answer."},
   {q:"Opponent says price of alternative halls rose, so no frustration. Reply?",options:["Agree","Distinguish: destruction = impossibility; mere expense/hardship alone would not frustrate — this is destruction","Rise in price always frustrates","Change topic"],answer:1,explain:"Concede the limit, win on the facts."},
   {q:"Closing line?",options:["We feel sad","No fault, no hall, no performance possible — discharged by frustration, money adjusted under Act 25","Pay us double","Hurry up"],answer:1,explain:"Elements + statute in one sentence."}]},
 {id:"client-misrep",loc:"chambers",mode:"Client Simulator",title:"Client: The 'New' Machine",topic:"Misrepresentation",skill:"Legal Reasoning",xp:80,
  story:"FICTIONAL CLIENT: 'The seller told me the machine was brand new and induced me to buy. It is refurbished and keeps breaking. I used it for two months after discovering the truth.'",
  hints:["False statement of fact + inducement.","Rescission bars: affirmation/lapse.","Ask what was said, evidence, timing."],
  steps:[
   {q:"First advice point?",options:["No remedy ever","Potential misrepresentation — rescission/damages, but check bars","Sue for duress","Ignore it"],answer:1,explain:"Classify statement, inducement, then remedies/bars."},
   {q:"Using it two months after discovery risks…",options:["Affirmation — may bar rescission","Automatic double damages","Frustration","Privity"],answer:0,explain:"Continued use after knowledge can affirm the contract."},
   {q:"Evidence to gather?",options:["Advert, messages, invoice, expert report on condition","Seller's horoscope","Nothing","Only feelings"],answer:0,explain:"Prove statement, falsity, inducement, loss."}]},
 {id:"tribunal-remedies",loc:"tribunal",mode:"Tribunal Boss",title:"BOSS II: Breach to Remedy",topic:"Remedies",skill:"Examination Excellence",xp:130,
  story:"BOSS PROBLEM (FICTIONAL): Supplier breaches a delivery contract. Buyer loses ordinary foreseeable profits, claims an unforeseeable luxury loss, and sat idle instead of buying substitute goods.",
  hints:["Hadley v Baxendale remoteness limbs.","Mitigation duty.","Expectation measure."],
  steps:[
   {q:"Ordinary foreseeable profits?",options:["Never recoverable","Recoverable subject to causation/mitigation","Automatic","Only nominal"],answer:1,explain:"First limb Hadley: arising naturally."},
   {q:"Unforeseeable luxury loss?",options:["Recoverable always","Likely too remote unless in parties' contemplation","Triple damages","Specific performance"],answer:1,explain:"Second limb requires contemplation/special knowledge."},
   {q:"Sitting idle instead of cover purchase?",options:["Increases damages","Failure to mitigate may reduce recoverable loss","Irrelevant","Creates illegality"],answer:1,explain:"Claimant must take reasonable steps to mitigate."},
   {q:"Winning structure?",options:["Facts only","Breach → causation → remoteness → mitigation → quantum → equitable alternatives","English cases list","One line"],answer:1,explain:"Remedies AIRAC order."}]}

];

/* ---------- STATE (saved in localStorage) ---------- */
const SAVE_KEY = "lexforge-v1";
let state = loadState();
function defaultState(){return {name:"",xp:0,completed:{},lessons:{},skills:{},attempts:0,correct:0,totalQ:0,topics:{},revision:[],achievements:[],personality:"Professor",reducedMotion:false,largeText:false,daily:{},streak:0,lastDaily:"",leaderboardConsent:false};}
function loadState(){try{const raw=localStorage.getItem(SAVE_KEY);if(raw)return Object.assign(defaultState(),JSON.parse(raw));}catch(e){}return defaultState();}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){}updateHUD();}
function rankFor(xp){let r=RANKS[0];for(const x of RANKS)if(xp>=x.xp)r=x;return r;}
function nextRank(xp){return RANKS.find(r=>r.xp>xp)||null;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function updateHUD(){
  document.getElementById("hud-name").textContent = state.name||"Guest";
  document.getElementById("hud-rank").textContent = rankFor(state.xp).name;
  document.getElementById("hud-xp").textContent = state.xp;
  document.body.classList.toggle("reduced-motion",!!state.reducedMotion);
  document.body.classList.toggle("large-text",!!state.largeText);
}
function award(xp,skill,topic,correctCount,totalCount){
  state.xp+=xp;
  if(skill)state.skills[skill]=(state.skills[skill]||0)+Math.max(1,Math.round(xp/10));
  if(topic){const t=state.topics[topic]||{correct:0,total:0};t.correct+=correctCount;t.total+=totalCount;state.topics[topic]=t;
    scheduleRevision(topic,totalCount?correctCount/totalCount:1);}
  state.correct+=correctCount;state.totalQ+=totalCount;state.attempts++;
  checkAchievements();save();
}
function scheduleRevision(topic,ratio){
  const days = ratio<0.6?1:ratio<0.85?3:7;
  const due = new Date(Date.now()+days*86400000).toISOString().slice(0,10);
  state.revision = state.revision.filter(r=>r.topic!==topic);
  state.revision.push({topic,due,interval:days});
}
const ACHIEVEMENTS=[
 {id:"first",icon:"🌱",name:"First Steps",test:s=>Object.keys(s.completed).length>=1},
 {id:"five",icon:"⚔️",name:"Five Missions Forged",test:s=>Object.keys(s.completed).length>=5},
 {id:"all",icon:"👑",name:"Nexus Champion",test:s=>Object.keys(s.completed).length>=MISSIONS.length},
 {id:"lessons",icon:"🔥",name:"Forge Apprentice",test:s=>Object.keys(s.lessons).length>=5},
 {id:"xp500",icon:"⭐",name:"500 XP",test:s=>s.xp>=500},
 {id:"airac",icon:"✍️",name:"AIRAC Author",test:s=>!!s.completed["airac-arena"]},
 {id:"exam",icon:"🏰",name:"Citadel Survivor",test:s=>!!s.completed["exam-survival"]},
 {id:"lessons15",icon:"🏆",name:"Forge Master I (15 lessons)",test:s=>Object.keys(s.lessons).length>=15},
 {id:"daily3",icon:"📅",name:"3-Day Streak",test:s=>(s.streak||0)>=3},
 {id:"xp1500",icon:"💎",name:"1,500 XP",test:s=>s.xp>=1500}
];
function checkAchievements(){for(const a of ACHIEVEMENTS)if(a.test(state)&&!state.achievements.includes(a.id))state.achievements.push(a.id);}

/* ---------- ORACLE tutor (simulation, rule-based) ---------- */
const PERSONALITIES=["Professor","Examiner","Senior Advocate","Judge","Researcher","Opposing Counsel"];
function oracleIntro(){
  const p=state.personality;
  const lines={Professor:"Let us build the principle step by step.",Examiner:"Marks follow the rubric. Precision, please.","Senior Advocate":"Structure wins cases. Issue, rule, application.",Judge:"Counsel, be ready to defend every proposition.",Researcher:"Check the authority before you cite it.","Opposing Counsel":"I will attack weak reasoning — strengthen it first."};
  return lines[p]||lines.Professor;
}
function oraclePanel(hints){
  return `<aside class="oracle" aria-label="Oracle tutor">
    <h3>🔮 ORACLE — Jurisprudence Intelligence <span class="badge violet">SIMULATION</span></h3>
    <p><strong>${esc(state.personality)}:</strong> ${esc(oracleIntro())}</p>
    <label for="personality">Tutor personality</label>
    <select id="personality">${PERSONALITIES.map(p=>`<option ${p===state.personality?"selected":""}>${p}</option>`).join("")}</select>
    <div class="row"><button class="btn" id="hint-btn" type="button">💡 Hint (0/3)</button></div>
    <div id="hint-box" aria-live="polite"></div>
  </aside>`;
}
function wireOracle(hints){
  const sel=document.getElementById("personality"),btn=document.getElementById("hint-btn"),box=document.getElementById("hint-box");
  if(sel)sel.addEventListener("change",()=>{state.personality=sel.value;save();box.innerHTML=`<p>Personality set to <strong>${esc(sel.value)}</strong> (simulation).</p>`;});
  let level=0;
  if(btn)btn.addEventListener("click",()=>{
    if(level<hints.length){box.innerHTML+=`<p><strong>Hint ${level+1}:</strong> ${esc(hints[level])}</p>`;level++;btn.textContent=`💡 Hint (${level}/3)`;}
    if(level>=hints.length){btn.disabled=true;btn.textContent="All hints revealed — now attempt it.";}
  });
}

/* ---------- VIEW ROUTER ---------- */
const app=document.getElementById("app");
let examTimer=null;
function show(view){
  if(examTimer){clearInterval(examTimer);examTimer=null;}
  document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  document.getElementById("welcome").hidden=true;app.hidden=false;
  ({nexus:viewNexus,campaign:viewCampaign,missions:viewMissions,dashboard:viewDashboard,revision:viewRevision,settings:viewSettings,leaderboard:viewLeaderboard,daily:viewDaily}[view]||viewNexus)();
  app.focus&&app.scrollIntoView({block:"start"});
}
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));

function missionCard(m){
  const done=state.completed[m.id];
  return `<article class="card"><span class="badge">${esc(m.mode)}</span><span class="badge gold">${m.xp} XP</span>${done?'<span class="badge done">✓ Completed</span>':""}
    <h3>${esc(m.title)}</h3><p>${esc(m.story.slice(0,140))}…</p>
    <p><strong>Topic:</strong> ${esc(m.topic)} · <strong>Skill:</strong> ${esc(m.skill)}</p>
    <button class="btn primary" data-mission="${m.id}">${done?"Replay mission":"Start mission"}</button></article>`;
}
function wireMissionButtons(scope){
  (scope||document).querySelectorAll("[data-mission]").forEach(b=>b.addEventListener("click",()=>playMission(b.dataset.mission)));
}

function viewNexus(){
  const done=Object.keys(state.completed).length;
  app.innerHTML=`<h2>🌌 Nexus City — City of Justice</h2>
  <p class="lead">Welcome, <strong>${esc(state.name||"Guest")}</strong>. Rank: <strong>${rankFor(state.xp).name}</strong> · ${state.xp} XP · ${done}/${MISSIONS.length+2} challenges completed. Choose a location — every door opens real content.</p>
  <div class="progress" role="progressbar" aria-valuenow="${state.xp}" aria-label="XP progress"><div style="width:${Math.min(100,state.xp/10)}%"></div></div>
  <div class="grid three">${LOCATIONS.map(l=>{
    const ms=MISSIONS.filter(m=>m.loc===l.id);
    const extra=l.id==="citadel"?" + AIRAC Arena + Examination Survival":l.id==="academy"?" + Lessons 1–15":"";
    return `<article class="card"><div class="icon floaty" aria-hidden="true">${l.icon}</div><h3>${l.name}</h3>
    <span class="badge">${esc(l.purpose)}</span><p>${esc(l.desc)}</p>
    <p>${ms.length} mission(s)${extra}</p>
    <button class="btn primary" data-loc="${l.id}">Enter ${l.name.replace("The ","")}</button></article>`;}).join("")}
  </div>
  <div class="grid">
    <article class="card highlight"><h3>📅 Daily Challenge</h3><p>One question a day. Streak: <strong>${state.streak||0} day(s)</strong>. ${state.lastDaily===todayKey()?"✅ Done today — come back tomorrow.":"Not done today yet."}</p><button class="btn gold" id="go-daily">Play daily challenge</button></article>
    <article class="card highlight"><h3>🏆 Leaderboard</h3><p>Publish your XP score (with your consent) or view the board. Offline? Local fallback shows your score.</p><button class="btn primary" id="go-leaderboard">Open leaderboard</button></article>
  </div>`;
  document.getElementById("go-daily").addEventListener("click",()=>show("daily"));
  document.getElementById("go-leaderboard").addEventListener("click",()=>show("leaderboard"));
  app.querySelectorAll("[data-loc]").forEach(b=>b.addEventListener("click",()=>viewLocation(b.dataset.loc)));
}
function viewLocation(id){
  const l=LOCATIONS.find(x=>x.id===id);
  const ms=MISSIONS.filter(m=>m.loc===id);
  let extra="";
  if(id==="academy")extra=`<div class="card"><h3>🔥 Contract Forge lessons</h3><p>Lessons 1–15 playable now inside the 150-lesson campaign.</p><button class="btn gold" id="go-campaign">Open Contract Forge</button></div>`;
  if(id==="citadel")extra=`<div class="grid">
    <article class="card"><span class="badge">AIRAC Arena</span><span class="badge gold">100 XP</span>${state.completed["airac-arena"]?'<span class="badge done">✓ Completed</span>':""}<h3>✍️ AIRAC Arena: The Shop Window</h3><p>Type a full AIRAC answer. Deterministic rubric: Area 10 · Issues 20 · Rules 25 · Application 35 · Conclusion 10.</p><button class="btn primary" id="go-airac">Enter AIRAC Arena</button></article>
    <article class="card"><span class="badge">Examination Survival</span><span class="badge gold">80 XP</span>${state.completed["exam-survival"]?'<span class="badge done">✓ Completed</span>':""}<h3>⏱️ Timed Examination</h3><p>5 questions, 2 minutes. Formation, offer, acceptance, consideration, Ghana statute.</p><button class="btn primary" id="go-exam">Start timed exam</button></article></div>`;
  app.innerHTML=`<button class="btn ghost" id="back">← Nexus City</button>
  <h2>${l.icon} ${l.name}</h2><p class="lead">${esc(l.desc)}</p>${extra}
  <div class="grid">${ms.map(missionCard).join("")||"<p>No standalone missions here yet — use the feature above.</p>"}</div>`;
  document.getElementById("back").addEventListener("click",()=>show("nexus"));
  const gc=document.getElementById("go-campaign");if(gc)gc.addEventListener("click",()=>show("campaign"));
  const ga=document.getElementById("go-airac");if(ga)ga.addEventListener("click",playAIRAC);
  const ge=document.getElementById("go-exam");if(ge)ge.addEventListener("click",playExam);
  wireMissionButtons(app);
}
function viewMissions(){
  app.innerHTML=`<h2>🎯 All Missions</h2><p class="lead">${MISSIONS.length} story missions + AIRAC Arena + timed Examination Survival. Fictional scenarios labelled; authorities real.</p>
  <div class="grid">${MISSIONS.map(missionCard).join("")}</div>
  <div class="grid"><article class="card"><h3>✍️ AIRAC Arena</h3><p>Typed answer, rubric-marked out of 100.</p><button class="btn primary" id="m-airac">Play AIRAC</button></article>
  <article class="card"><h3>⏱️ Examination Survival</h3><p>5 questions in 2 minutes.</p><button class="btn primary" id="m-exam">Play exam</button></article></div>`;
  wireMissionButtons(app);
  document.getElementById("m-airac").addEventListener("click",playAIRAC);
  document.getElementById("m-exam").addEventListener("click",playExam);
}

/* ---------- CONTRACT FORGE CAMPAIGN ---------- */
function viewCampaign(){
  const doneLessons=Object.keys(state.lessons).length;
  app.innerHTML=`<h2>🔥 Contract Forge — Ghanaian Law of Contract</h2>
  <p class="lead">150-lesson architecture. <strong>Lessons 1–15 are playable in v2</strong> (${doneLessons}/15 done). Lessons 16–150 are honestly locked/coming — not faked. Source spine: Dowuona-Hammond (2011) + Contracts Act 1960 (Act 25).</p>
  <div class="progress"><div style="width:${doneLessons/150*100}%"></div></div>
  ${CHAPTERS.map(ch=>{
    let chips="";
    for(let n=ch.range[0];n<=ch.range[1];n++){
      const playable=n<=15, done=state.lessons[n];
      chips+=`<button class="chip ${playable?"playable":"locked"} ${done?"done":""}" ${playable?`data-lesson="${n}"`:"disabled"} aria-label="Lesson ${n}${playable?"":" locked, coming in a later version"}">${done?"✓ ":""}${n}${playable?"":" 🔒"}</button>`;
    }
    return `<details ${ch.range[0]===1?"open":""}><summary>${esc(ch.title)} <span class="badge">Lessons ${ch.range[0]}–${ch.range[1]}</span>${ch.range[0]===1?'<span class="badge done">1–15 playable</span>':'<span class="badge gold">coming</span>'}</summary><div class="lesson-chips">${chips}</div></details>`;
  }).join("")}
  <div class="grid">${LESSONS.map(l=>`<article class="card"><span class="badge">Lesson ${l.id}</span><span class="badge gold">${l.xp} XP</span>${state.lessons[l.id]?'<span class="badge done">✓ Done</span>':""}<h3>${esc(l.title)}</h3><p>${esc(l.topic)}</p><button class="btn primary" data-lesson="${l.id}">${state.lessons[l.id]?"Review lesson":"Play lesson"}</button></article>`).join("")}</div>`;
  app.querySelectorAll("[data-lesson]").forEach(b=>b.addEventListener("click",()=>playLesson(+b.dataset.lesson)));
}
function playLesson(id){
  const l=LESSONS.find(x=>x.id===id);if(!l)return;
  app.innerHTML=`<button class="btn ghost" id="back">← Contract Forge</button>
  <h2>Lesson ${l.id}: ${esc(l.title)}</h2><span class="badge">${esc(l.topic)}</span><span class="badge gold">${l.xp} XP</span>
  ${l.body.map(p=>`<p class="lead" style="color:var(--ink)">${esc(p)}</p>`).join("")}
  <div class="card"><h3>⚡ Understanding check</h3><p><strong>${esc(l.check.q)}</strong></p>
  <div id="opts">${l.check.options.map((o,i)=>`<button class="option" data-i="${i}">${"ABCD"[i]}. ${esc(o)}</button>`).join("")}</div>
  <div id="fb"></div></div>
  ${oraclePanel(["Re-read the bold principle in the lesson body.","Eliminate options that ignore Ghana statute where it applies.","Ask: offer, acceptance, consideration, intention — which element fails?"])}
  <p class="fine">Source note: ${esc(l.source)}</p>`;
  document.getElementById("back").addEventListener("click",()=>show("campaign"));
  wireOracle(["Re-read the principle in the lesson body.","Eliminate options that ignore Ghana statute where it applies.","Ask: offer, acceptance, consideration, intention — which element fails?"]);
  let answered=false;
  app.querySelectorAll("#opts .option").forEach(btn=>btn.addEventListener("click",()=>{
    if(answered)return;answered=true;
    const i=+btn.dataset.i, ok=i===l.check.answer;
    app.querySelectorAll("#opts .option").forEach((b,j)=>{b.disabled=true;if(j===l.check.answer)b.classList.add("correct");else if(j===i)b.classList.add("wrong");});
    const first=!state.lessons[l.id];
    if(first){state.lessons[l.id]=true;award(ok?l.xp:Math.round(l.xp/2),l.skill,l.topic,ok?1:0,1);}
    document.getElementById("fb").innerHTML=`<div class="feedback ${ok?"good":"bad"}"><strong>${ok?"✅ Correct":"❌ Not quite — misconception check"}</strong><p>${esc(l.check.explain)}</p><p>${first?`+${ok?l.xp:Math.round(l.xp/2)} XP · revision scheduled for “${esc(l.topic)}”.`:"Review complete (XP already earned for this lesson)."}</p></div>
    <div class="row">${id<15?`<button class="btn primary" id="next-lesson">Next lesson →</button>`:`<button class="btn primary" id="next-lesson">Back to campaign</button>`}<button class="btn" id="to-nexus">Nexus City</button></div>`;
    document.getElementById("next-lesson").addEventListener("click",()=>id<15?playLesson(id+1):show("campaign"));
    document.getElementById("to-nexus").addEventListener("click",()=>show("nexus"));
  }));
}

/* ---------- MISSION PLAYER (story → decisions → feedback) ---------- */
function playMission(id){
  const m=MISSIONS.find(x=>x.id===id);if(!m)return;
  let step=0,score=0;
  function renderStep(){
    const s=m.steps[step];
    app.innerHTML=`<button class="btn ghost" id="back">← Missions</button>
    <h2>${esc(m.title)}</h2><span class="badge">${esc(m.mode)}</span><span class="badge gold">${m.xp} XP</span><span class="badge violet">Step ${step+1}/${m.steps.length}</span>
    <div class="progress"><div style="width:${step/m.steps.length*100}%"></div></div>
    <div class="card"><h3>📁 Case file</h3><p>${esc(m.story)}</p></div>
    <div class="card"><p><strong>${esc(s.q)}</strong></p>
    <div id="opts">${s.options.map((o,i)=>`<button class="option" data-i="${i}">${"ABCD"[i]}. ${esc(o)}</button>`).join("")}</div>
    <div id="fb"></div></div>
    ${oraclePanel(m.hints)}`;
    document.getElementById("back").addEventListener("click",()=>show("missions"));
    wireOracle(m.hints);
    let answered=false;
    app.querySelectorAll("#opts .option").forEach(btn=>btn.addEventListener("click",()=>{
      if(answered)return;answered=true;
      const i=+btn.dataset.i, ok=i===s.answer; if(ok)score++;
      app.querySelectorAll("#opts .option").forEach((b,j)=>{b.disabled=true;if(j===s.answer)b.classList.add("correct");else if(j===i)b.classList.add("wrong");});
      document.getElementById("fb").innerHTML=`<div class="feedback ${ok?"good":"bad"}"><strong>${ok?"✅ Correct":"❌ Misconception identified"}</strong><p>${esc(s.explain)}</p></div>
      <button class="btn primary big" id="next">${step+1<m.steps.length?"Next decision →":"Complete mission 🏁"}</button>`;
      document.getElementById("next").addEventListener("click",()=>{step++;step<m.steps.length?renderStep():finish();});
    }));
  }
  function finish(){
    const ratio=score/m.steps.length;
    const earned=Math.round(m.xp*(0.4+0.6*ratio));
    const first=!state.completed[m.id];
    if(first){state.completed[m.id]=true;award(earned,m.skill,m.topic,score,m.steps.length);}
    app.innerHTML=`<h2>🏁 Mission complete: ${esc(m.title)}</h2>
    <div class="card"><div class="kv">
      <div class="stat"><b>${score}/${m.steps.length}</b>Decisions correct</div>
      <div class="stat"><b>${first?earned:0}</b>XP earned${first?"":" (replay)"}</div>
      <div class="stat"><b>${state.xp}</b>Total XP</div>
      <div class="stat"><b>${rankFor(state.xp).name}</b>Rank</div></div>
    <p>${ratio===1?"Flawless reasoning. The Tribunal notices you. 👑":ratio>=0.6?"Strong work. Review the missed point — it is now in your revision queue.":"Tough mission. ORACLE has scheduled this topic for early revision. Retry after review."}</p>
    <p class="fine">Topic “${esc(m.topic)}” scheduled for spaced revision. Skill +${Math.max(1,Math.round(earned/10))} ${esc(m.skill)}.</p>
    <div class="row"><button class="btn primary" id="again">Replay</button><button class="btn" id="all">All missions</button><button class="btn gold" id="nexus">Nexus City</button></div></div>`;
    document.getElementById("again").addEventListener("click",()=>playMission(m.id));
    document.getElementById("all").addEventListener("click",()=>show("missions"));
    document.getElementById("nexus").addEventListener("click",()=>show("nexus"));
  }
  renderStep();
}

/* ---------- AIRAC ARENA (deterministic rubric, /100) ---------- */
const AIRAC={
  problem:"FICTIONAL PROBLEM: A shop in Accra displays a phone tagged GH₵1,500 (a pricing error; intended GH₵2,500). Ama takes it to the till with GH₵1,500. The shop refuses. Ama says: 'The tag was an offer, I accepted, we have a contract.' Advise Ama using AIRAC.",
  groups:{
    area:["contract","formation","offer and acceptance"],
    issues:["whether","invitation to treat","offer","acceptance"],
    rules:["boots","fisher v bell","carlill","invitation to treat","counter"],
    application:["display","till","shop","refuse","price","tag","customer"],
    conclusion:["no contract","unlikely","advise","conclude","therefore"]
  },
  model:"AREA: Law of contract — formation (offer and acceptance). ISSUES: Whether the price tag was an offer or an invitation to treat; whether any acceptance formed a contract. RULES: Displays are generally invitations to treat (Pharmaceutical Society v Boots; Fisher v Bell); the customer offers at the till and the shop may accept or refuse. Carlill is distinguishable: a clear unilateral reward promise. APPLICATION: The tag invited offers; Ama offered GH₵1,500 at the till; the shop refused, so no acceptance and no contract on these facts. Counter-argument (tag as offer) fails under Boots unless clear words showed intention to be bound. CONCLUSION: Ama is unlikely to enforce GH₵1,500 on contract principles; consider any applicable consumer/pricing regulation separately and negotiate."
};
function scoreAIRAC(text){
  const t=" "+text.toLowerCase()+" ";
  const hits=keys=>keys.filter(k=>t.includes(k)).length;
  const words=text.trim()?text.trim().split(/\s+/).length:0;
  const area=Math.min(10,hits(AIRAC.groups.area)*4+(t.includes("area")?2:0));
  const issues=Math.min(20,hits(AIRAC.groups.issues)*5+(t.includes("whether")?5:0));
  const rules=Math.min(25,hits(AIRAC.groups.rules)*6);
  const application=Math.min(35,hits(AIRAC.groups.application)*4+(words>90?7:words>50?4:0));
  const conclusion=Math.min(10,hits(AIRAC.groups.conclusion)*4);
  return {area,issues,rules,application,conclusion,total:area+issues+rules+application+conclusion,words};
}
function playAIRAC(){
  app.innerHTML=`<button class="btn ghost" id="back">← Examination Citadel</button>
  <h2>✍️ AIRAC Arena</h2><span class="badge">Area 10 · Issues 20 · Rules 25 · Application 35 · Conclusion 10</span>
  <div class="card"><h3>Problem</h3><p>${esc(AIRAC.problem)}</p>
  <p class="fine">Structure tip: label each AIRAC section. Name authorities. Apply to THESE facts. End with advice.</p>
  <label for="airac-text"><strong>Your answer</strong> (aim 150–250 words)</label>
  <textarea id="airac-text" placeholder="AREA: … ISSUES: Whether… RULES: … APPLICATION: … CONCLUSION: …"></textarea>
  <p class="fine"><span id="wc">0</span> words</p>
  <button class="btn primary big" id="mark">Submit for marking</button><div id="result"></div></div>
  ${oraclePanel(["Start: 'AREA: contract formation. ISSUES: Whether the tag…'","Rules need Boots/Fisher v Bell, and distinguish Carlill.","Application must use tag, till, refusal — not retell the story."])}`;
  document.getElementById("back").addEventListener("click",()=>viewLocation("citadel"));
  wireOracle(["Start with AREA and ISSUES using 'Whether…'.","Cite Boots/Fisher v Bell; distinguish Carlill.","Apply to tag, till and refusal; conclude with advice."]);
  const ta=document.getElementById("airac-text");
  ta.addEventListener("input",()=>document.getElementById("wc").textContent=ta.value.trim()?ta.value.trim().split(/\s+/).length:0);
  document.getElementById("mark").addEventListener("click",()=>{
    if(ta.value.trim().split(/\s+/).filter(Boolean).length<30){
      document.getElementById("result").innerHTML=`<div class="feedback bad"><strong>Too short to mark fairly.</strong><p>Write at least 30 words with AIRAC headings, then resubmit. Examiners cannot award what is not on the page.</p></div>`;return;
    }
    const s=scoreAIRAC(ta.value);
    const first=!state.completed["airac-arena"];
    if(first){state.completed["airac-arena"]=true;award(Math.round(s.total), "Legal Writing","AIRAC",Math.round(s.total/20),5);}
    const row=(label,got,max,tip)=>`<tr><td>${label}</td><td><strong>${got}/${max}</strong></td><td>${got>=max*0.7?"Strong.":tip}</td></tr>`;
    document.getElementById("result").innerHTML=`<div class="feedback ${s.total>=60?"good":"bad"}">
    <h3>Examiner feedback (deterministic rubric — simulation)</h3>
    <p><strong>Total: ${s.total}/100</strong> · ${s.words} words ${first?`· +${s.total} XP`:"· replay (no extra XP)"}</p>
    <table><tr><th>Section</th><th>Mark</th><th>Improve</th></tr>
    ${row("Area of law",s.area,10,"Name contract formation explicitly.")}
    ${row("Issues",s.issues,20,"Frame 'Whether the tag was an offer or invitation to treat.'")}
    ${row("Rules & authorities",s.rules,25,"Add Boots, Fisher v Bell; distinguish Carlill.")}
    ${row("Application",s.application,35,"Apply to tag/till/refusal; answer the counter-argument.")}
    ${row("Conclusion",s.conclusion,10,"End with clear advice: likely no contract.")}
    </table>
    <details><summary>Compare with model answer</summary><p>${esc(AIRAC.model)}</p></details>
    <p class="fine">Honest limit: marking is keyword/structure-based, not human/AI marking. Use it for structure training; verify law from sources.</p></div>
    <div class="row"><button class="btn primary" id="retry">Rewrite answer</button><button class="btn gold" id="nexus2">Nexus City</button></div>`;
    document.getElementById("retry").addEventListener("click",playAIRAC);
    document.getElementById("nexus2").addEventListener("click",()=>show("nexus"));
  });
}

/* ---------- EXAMINATION SURVIVAL (timed) ---------- */
const EXAM_QS=[
 {q:"Formation checklist — which is NOT required?",options:["Offer","Acceptance","Consideration","Written document in every case"],answer:3,explain:"Most contracts need no writing unless a formality rule applies."},
 {q:"Shop shelf display is generally…",options:["An offer","An invitation to treat","Acceptance","Consideration"],answer:1,explain:"Boots principle."},
 {q:"Counter-offer effect (Hyde v Wrench)?",options:["Keeps original offer alive","Destroys original offer","Creates contract","Doubles price"],answer:1,explain:"Counter-offer = rejection + new offer."},
 {q:"Act 25 s.8(2) concerns…",options:["Waiver of debt/part-debt binding without consideration","Land registration","Criminal liability","Tax"],answer:0,explain:"Ghana departure from Foakes v Beer."},
 {q:"Constitution Article 1: inconsistent law is…",options:["Fully valid","Void to extent of inconsistency","Above Constitution","Advisory"],answer:1,explain:"Constitutional supremacy, partial voidness."}
];
function playExam(){
  let i=0,score=0,seconds=120,finished=false;
  function finish(reason){
    if(finished)return;finished=true;if(examTimer)clearInterval(examTimer);
    const first=!state.completed["exam-survival"];
    const earned=Math.round(80*(score/EXAM_QS.length));
    if(first){state.completed["exam-survival"]=true;award(earned,"Examination Excellence","Exam technique",score,EXAM_QS.length);}
    app.innerHTML=`<h2>🏰 Examination Survival — Result</h2><div class="card">
    <div class="kv"><div class="stat"><b>${score}/${EXAM_QS.length}</b>Correct</div>
    <div class="stat"><b>${first?earned:0}</b>XP earned</div>
    <div class="stat"><b>${state.xp}</b>Total XP</div>
    <div class="stat"><b>${rankFor(state.xp).name}</b>Rank</div></div>
    <p>${esc(reason)} ${score>=4?"Citadel-grade. Keep the speed + accuracy combo.":score>=3?"Passing form. Review misses in Revision.":"The Citadel is strict — review Lessons 1–15, then retry."}</p>
    <div class="row"><button class="btn primary" id="retry">Retry exam</button><button class="btn gold" id="nexus3">Nexus City</button></div></div>`;
    document.getElementById("retry").addEventListener("click",playExam);
    document.getElementById("nexus3").addEventListener("click",()=>show("nexus"));
  }
  function render(){
    const s=EXAM_QS[i];
    app.innerHTML=`<h2>⏱️ Examination Survival</h2>
    <p>Question ${i+1}/${EXAM_QS.length} · Score ${score} · <span class="timer" id="timer" aria-label="Time remaining">${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}</span></p>
    <div class="progress"><div style="width:${i/EXAM_QS.length*100}%"></div></div>
    <div class="card"><p><strong>${esc(s.q)}</strong></p>
    ${s.options.map((o,j)=>`<button class="option" data-j="${j}">${"ABCD"[j]}. ${esc(o)}</button>`).join("")}
    <div id="fb"></div></div>`;
    let answered=false;
    app.querySelectorAll(".option").forEach(btn=>btn.addEventListener("click",()=>{
      if(answered||finished)return;answered=true;
      const j=+btn.dataset.j,ok=j===s.answer;if(ok)score++;
      app.querySelectorAll(".option").forEach((b,k)=>{b.disabled=true;if(k===s.answer)b.classList.add("correct");else if(k===j)b.classList.add("wrong");});
      document.getElementById("fb").innerHTML=`<div class="feedback ${ok?"good":"bad"}"><strong>${ok?"✅":"❌"}</strong> ${esc(s.explain)}</div>
      <button class="btn primary big" id="next">${i+1<EXAM_QS.length?"Next question →":"Submit exam 🏁"}</button>`;
      document.getElementById("next").addEventListener("click",()=>{i++;i<EXAM_QS.length?render():finish("Exam submitted in time.");});
    }));
  }
  render();
  examTimer=setInterval(()=>{seconds--;const t=document.getElementById("timer");
    if(t)t.textContent=`${Math.floor(Math.max(seconds,0)/60)}:${String(Math.max(seconds,0)%60).padStart(2,"0")}`;
    if(seconds<=0)finish("Time expired — unanswered questions score zero, as in a real hall.");},1000);
}

/* ---------- DASHBOARD / REVISION / SETTINGS ---------- */
function viewDashboard(){
  const acc=state.totalQ?Math.round(state.correct/state.totalQ*100):0;
  const nr=nextRank(state.xp);
  const weak=Object.entries(state.topics).map(([t,v])=>({t,pct:v.total?Math.round(v.correct/v.total*100):0,n:v.total}))
    .sort((a,b)=>a.pct-b.pct).slice(0,5);
  app.innerHTML=`<h2>📊 Dashboard — ${esc(state.name||"Guest")}</h2>
  <p class="lead">Rank <strong>${rankFor(state.xp).name}</strong>${nr?` · ${nr.xp-state.xp} XP to ${nr.name}`:" · maximum rank reached 👑"} <span class="fine">(fictional game rank, not a qualification)</span></p>
  <div class="kv">
    <div class="card stat"><b>${state.xp}</b>Total XP</div>
    <div class="card stat"><b>${Object.keys(state.completed).length}/${MISSIONS.length+2}</b>Challenges done</div>
    <div class="card stat"><b>${Object.keys(state.lessons).length}/15</b>Lessons done (of 150)</div>
    <div class="card stat"><b>${acc}%</b>Accuracy (${state.correct}/${state.totalQ})</div>
  </div>
  <div class="grid"><article class="card"><h3>🌳 Skill tree</h3>
    ${SKILLS.map(s=>{const v=state.skills[s]||0;return `<p><strong>${s}</strong> — ${v} pts</p><div class="progress"><div style="width:${Math.min(100,v*4)}%"></div></div>`;}).join("")}
  </article>
  <article class="card"><h3>🏆 Achievements</h3>
    ${ACHIEVEMENTS.map(a=>`<p>${state.achievements.includes(a.id)?a.icon+" <strong>"+a.name+"</strong> ✓":"🔒 "+a.name}</p>`).join("")}
    <h3>🎯 Weakest topics</h3>
    ${weak.length?weak.map(w=>`<p><strong>${esc(w.t)}</strong> — ${w.pct}% (${w.n} answers)</p>`).join(""):"<p>Play a mission to generate analytics.</p>"}
  </article></div>
  <div class="row"><button class="btn primary" id="d-missions">Play missions</button><button class="btn" id="d-revision">Revision queue</button><button class="btn gold" id="d-campaign">Contract Forge</button></div>`;
  document.getElementById("d-missions").addEventListener("click",()=>show("missions"));
  document.getElementById("d-revision").addEventListener("click",()=>show("revision"));
  document.getElementById("d-campaign").addEventListener("click",()=>show("campaign"));
}
function viewRevision(){
  const today=new Date().toISOString().slice(0,10);
  const items=[...state.revision].sort((a,b)=>a.due.localeCompare(b.due));
  app.innerHTML=`<h2>🔁 Revision Centre</h2>
  <p class="lead">Spaced repetition: weak topics return in 1 day, stronger in 3–7 days. Mark reviewed to push the interval out (1 → 3 → 7 → 14 → 30 days).</p>
  ${items.length?items.map((r,i)=>`<article class="card"><h3>${esc(r.topic)}</h3>
    <p>Due: <strong>${r.due}</strong> ${r.due<=today?'<span class="badge gold">DUE NOW</span>':'<span class="badge">scheduled</span>'} · interval ${r.interval} day(s)</p>
    <div class="row"><button class="btn primary" data-review="${i}">✓ Reviewed — reschedule</button><button class="btn" data-practise="${esc(r.topic)}">Practise related mission</button></div></article>`).join("")
  :`<div class="card"><p>No revision scheduled yet. Complete a lesson or mission and ORACLE will queue the topic.</p><button class="btn primary" id="r-start">Start Lesson 1</button></div>`}`;
  const start=document.getElementById("r-start");if(start)start.addEventListener("click",()=>playLesson(1));
  app.querySelectorAll("[data-review]").forEach(b=>b.addEventListener("click",()=>{
    const item=items[+b.dataset.review];
    const ladder=[1,3,7,14,30];const next=ladder.find(d=>d>item.interval)||30;
    state.revision=state.revision.filter(r=>r.topic!==item.topic);
    state.revision.push({topic:item.topic,interval:next,due:new Date(Date.now()+next*86400000).toISOString().slice(0,10)});
    state.xp+=5;checkAchievements();save();viewRevision();
  }));
  app.querySelectorAll("[data-practise]").forEach(b=>b.addEventListener("click",()=>{
    const m=MISSIONS.find(x=>x.topic===b.dataset.practise);
    if(m)playMission(m.id);else show("missions");
  }));
}
function viewSettings(){
  app.innerHTML=`<h2>⚙ Settings & Accessibility</h2>
  <div class="card">
    <label for="set-name"><strong>Advocate name</strong></label>
    <input type="text" id="set-name" maxlength="30" value="${esc(state.name)}">
    <label for="set-personality"><strong>ORACLE personality (simulation)</strong></label>
    <select id="set-personality">${PERSONALITIES.map(p=>`<option ${p===state.personality?"selected":""}>${p}</option>`).join("")}</select>
    <p><label><input type="checkbox" id="set-motion" ${state.reducedMotion?"checked":""}> Reduce motion</label></p>
    <p><label><input type="checkbox" id="set-text" ${state.largeText?"checked":""}> Larger text</label></p>
    <div class="row"><button class="btn primary" id="save-settings">Save settings</button>
    <button class="btn" id="export">⬇ Export progress (JSON)</button>
    <button class="btn ghost" id="reset">Reset all progress</button></div>
    <div id="set-fb"></div>
    <p class="fine">Privacy: progress is stored only in this browser's localStorage. No accounts, no tracking, no API keys. Export before clearing browser data.</p>
    <p class="fine">Sources: Contracts Act 1960 (Act 25); 1992 Constitution Art.1; Carlill [1893] 1 QB 256; Boots [1953] 1 QB 401; Fisher v Bell [1961] 1 QB 394; Hyde v Wrench (1840) 3 Beav 334. Verify via GhaLII (ghalii.org) / official sources. Educational only — not legal advice.</p>
  </div>`;
  document.getElementById("save-settings").addEventListener("click",()=>{
    state.name=document.getElementById("set-name").value.trim().slice(0,30);
    state.personality=document.getElementById("set-personality").value;
    state.reducedMotion=document.getElementById("set-motion").checked;
    state.largeText=document.getElementById("set-text").checked;
    save();document.getElementById("set-fb").innerHTML=`<div class="feedback good">✅ Settings saved.</div>`;
  });
  document.getElementById("export").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="lexforge-progress.json";a.click();
    URL.revokeObjectURL(a.href);
  });
  document.getElementById("reset").addEventListener("click",()=>{
    if(confirm("Reset ALL Lexforge progress on this device?")){state=defaultState();save();show("nexus");}
  });
}


/* ---------- DAILY CHALLENGE (one question per calendar day) ---------- */
const DAILY_QS=[
 {q:"Act 25 s.8(1): promise to keep an offer open, unpaid — Ghana?",options:["Unbinding","Binding despite no consideration","Binding only if written","Illegal"],answer:1,explain:"s.8(1) Ghana departure from English law.",topic:"Consideration"},
 {q:"Shelf display is generally…",options:["Offer","Invitation to treat","Acceptance","Warranty"],answer:1,explain:"Boots principle.",topic:"Invitation to treat"},
 {q:"Counter-offer effect?",options:["Keeps offer alive","Destroys original offer","Creates contract","Doubles price"],answer:1,explain:"Hyde v Wrench.",topic:"Acceptance"},
 {q:"Privity in Ghana is modified by…",options:["Act 25 ss.5–6A","Nothing","Custom only","Tax law"],answer:0,explain:"Third-party rights under Act 25.",topic:"Privity"},
 {q:"Frustration consequences in Ghana: which sections?",options:["Act 25 ss.1–4","Act 25 s.17 only","Constitution Art.1","Act 137 s.8"],answer:0,explain:"ss.1–4 adjust money/benefits.",topic:"Discharge"},
 {q:"Breach of condition allows…",options:["Damages only","Termination + damages","Nothing","Imprisonment"],answer:1,explain:"Condition = vital term.",topic:"Terms"},
 {q:"Hadley v Baxendale is about…",options:["Remoteness of damages","Offer","Capacity","Illegality"],answer:0,explain:"Foreseeability/contemplation limits damages.",topic:"Remedies"},
 {q:"False statement of fact inducing a contract = ?",options:["Duress","Misrepresentation","Frustration","Privity"],answer:1,explain:"Rescission/damages may follow.",topic:"Misrepresentation"},
 {q:"Illegitimate threat vitiating consent = ?",options:["Mistake","Duress","Warranty","Assignment"],answer:1,explain:"Contract voidable for duress.",topic:"Duress & undue influence"},
 {q:"Constitution Art.1: inconsistent law is…",options:["Valid","Void to extent of inconsistency","Supreme","Advisory"],answer:1,explain:"Constitutional supremacy.",topic:"Constitutional supremacy"}
];
function todayKey(){return new Date().toISOString().slice(0,10);}
function dailyQuestion(){
  const key=todayKey();let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))>>>0;
  return DAILY_QS[h%DAILY_QS.length];
}
function viewDaily(){
  const key=todayKey(),q=dailyQuestion(),done=state.daily&&state.daily[key];
  app.innerHTML=`<h2>📅 Daily Challenge — ${key}</h2>
  <p class="lead">Streak: <strong>${state.streak||0} day(s)</strong> 🔥 One question, 30 XP for correct, 10 XP for attempting. Topic: ${esc(q.topic)}.</p>
  <div class="card"><p><strong>${esc(q.q)}</strong></p>
  <div id="opts">${q.options.map((o,i)=>`<button class="option" data-i="${i}" ${done?"disabled":""}>${"ABCD"[i]}. ${esc(o)}</button>`).join("")}</div>
  <div id="fb">${done?`<div class="feedback good">✅ Already completed today. ${esc(q.explain)} Come back tomorrow to extend your streak.</div>`:""}</div></div>
  <div class="row"><button class="btn primary" id="d-nexus">Nexus City</button><button class="btn gold" id="d-board">Leaderboard</button></div>`;
  document.getElementById("d-nexus").addEventListener("click",()=>show("nexus"));
  document.getElementById("d-board").addEventListener("click",()=>show("leaderboard"));
  if(done)return;
  let answered=false;
  app.querySelectorAll("#opts .option").forEach(btn=>btn.addEventListener("click",()=>{
    if(answered)return;answered=true;
    const i=+btn.dataset.i,ok=i===q.answer;
    app.querySelectorAll("#opts .option").forEach((b,j)=>{b.disabled=true;if(j===q.answer)b.classList.add("correct");else if(j===i)b.classList.add("wrong");});
    // Streak: consecutive calendar days
    const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);
    state.streak=(state.lastDaily===yesterday)?(state.streak||0)+1:1;
    state.lastDaily=key;state.daily=state.daily||{};state.daily[key]=true;
    award(ok?30:10,"Examination Excellence",q.topic,ok?1:0,1);
    document.getElementById("fb").innerHTML=`<div class="feedback ${ok?"good":"bad"}"><strong>${ok?"✅ Correct +30 XP":"❌ +10 XP for attempting"}</strong><p>${esc(q.explain)}</p><p>Streak: ${state.streak} day(s) 🔥</p></div>`;
  }));
}

/* ---------- LEADERBOARD (Netlify Functions API + offline fallback) ----------
   POST /api/score {name,xp,rank} · GET /api/leaderboard -> {scores:[...]}
   Consent first: nothing is published without ticking the box. */
async function apiFetch(path,opts){
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),6000);
  try{const r=await fetch(path,Object.assign({signal:ctrl.signal},opts||{}));
    if(!r.ok)throw new Error("HTTP "+r.status);return await r.json();}
  finally{clearTimeout(t);}
}
function viewLeaderboard(){
  app.innerHTML=`<h2>🏆 Leaderboard — Tribunal of Champions</h2>
  <p class="lead">Your score: <strong>${esc(state.name||"Guest")} · ${state.xp} XP · ${rankFor(state.xp).name}</strong></p>
  <div class="card">
    <p><label><input type="checkbox" id="lb-consent" ${state.leaderboardConsent?"checked":""}> I consent to publish my advocate name, XP and rank on the public leaderboard.</label></p>
    <div class="row"><button class="btn gold" id="lb-publish">⬆ Publish my score</button>
    <button class="btn primary" id="lb-refresh">↻ Refresh board</button></div>
    <div id="lb-status" aria-live="polite"></div>
    <div id="lb-board"><p class="fine">Loading board…</p></div>
    <p class="fine">Privacy: only name/XP/rank are sent, only when you publish. Server store is in-memory in v2 and may reset — your device progress is the master record.</p>
  </div>`;
  const status=document.getElementById("lb-status"),board=document.getElementById("lb-board");
  function localFallback(msg){
    board.innerHTML=`<div class="feedback bad"><strong>Offline / API unavailable.</strong><p>${esc(msg)}</p></div>
    <table><tr><th>#</th><th>Advocate</th><th>XP</th><th>Rank</th></tr>
    <tr><td>1</td><td>${esc(state.name||"Guest")} (you, local)</td><td>${state.xp}</td><td>${rankFor(state.xp).name}</td></tr></table>`;
  }
  async function load(){
    board.innerHTML=`<p class="fine">Loading board…</p>`;
    try{
      const data=await apiFetch("/api/leaderboard");
      const scores=Array.isArray(data.scores)?data.scores:[];
      if(!scores.length){board.innerHTML=`<p>No published scores yet. Be the first champion. 👑</p>`;return;}
      board.innerHTML=`<table><tr><th>#</th><th>Advocate</th><th>XP</th><th>Rank</th></tr>
      ${scores.map((x,i)=>`<tr class="${i===0?"champion":""}"><td>${i===0?"👑":i+1}</td><td>${esc(x.name||"Anonymous")}</td><td>${Number(x.xp)||0}</td><td>${esc(x.rank||"")}</td></tr>`).join("")}</table>`;
    }catch(e){localFallback("Could not reach /api/leaderboard ("+e.message+"). Showing your local score instead — progress is safe on this device.");}
  }
  document.getElementById("lb-refresh").addEventListener("click",load);
  document.getElementById("lb-publish").addEventListener("click",async()=>{
    const consent=document.getElementById("lb-consent").checked;
    state.leaderboardConsent=consent;save();
    if(!consent){status.innerHTML=`<div class="feedback bad">Tick the consent box first — nothing was published.</div>`;return;}
    status.innerHTML=`<p class="fine">Publishing…</p>`;
    try{
      await apiFetch("/api/score",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:(state.name||"Guest").slice(0,40),xp:state.xp,rank:rankFor(state.xp).name})});
      status.innerHTML=`<div class="feedback good">✅ Score published. Refreshing board…</div>`;load();
    }catch(e){
      status.innerHTML=`<div class="feedback bad"><strong>Publish failed (offline/API).</strong><p>${esc(e.message)} — your XP is safe locally; try again when online.</p></div>`;
      localFallback("Publish could not reach the server.");
    }
  });
  load();
}

/* ---------- ENTRY ---------- */
function enter(name){
  if(name)state.name=name.slice(0,30);
  save();show("nexus");
}
document.getElementById("entry-form").addEventListener("submit",e=>{
  e.preventDefault();enter(document.getElementById("player-name").value.trim());
});
document.getElementById("guest-btn").addEventListener("click",()=>enter(state.name||"Guest Advocate"));
if(state.name)document.getElementById("player-name").value=state.name;
updateHUD();

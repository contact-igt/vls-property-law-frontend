export const propertyLawAssessment = [
  { id: "q1", question: "Which section of the Registration Act deals with documents whose registration is compulsory?", options: ["Section 17", "Section 18", "Section 23", "Section 49"], answer: 0 },
  { id: "q2", question: "Except in the case of wills, a document must ordinarily be presented for registration within:", options: ["15 days from execution", "30 days from execution", "4 months from execution", "1 year from execution"], answer: 2 },
  { id: "q3", question: "A document relating to land should generally be registered in the office where:", options: ["The buyer resides", "The seller resides", "The property is situated", "The advocate’s office is situated"], answer: 2 },
  { id: "q4", question: "Who can present a document for registration under the Registration Act 1908?", options: ["Only the purchaser", "Only the village officer", "The executant, claimant, representative, assign or authorised agent", "Any stranger"], answer: 2 },
  { id: "q5", question: "A mortgage by deposit of title deeds is commonly known as:", options: ["English mortgage", "Usufructuary mortgage", "Equitable mortgage", "Simple gift"], answer: 2 },
  { id: "q6", question: "A lease under the Transfer of Property Act is a transfer of:", options: ["Ownership absolutely", "Right to enjoy immovable property for a certain time or in perpetuity", "Right to inherit property", "Criminal liability"], answer: 1 },
  { id: "q7", question: "What does the doctrine of lis pendens under Section 52 of the Transfer of Property Act mean?", options: ["Property involved in a pending suit should not be transferred so as to affect rights in litigation", "Every transfer during suit is always valid against all parties", "Only movable property is affected", "Registration is unnecessary during litigation"], answer: 0 },
  { id: "q8", question: "What is the main object of the Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017?", options: ["Abolish all private tenancies", "Balance the rights and responsibilities of landlords and tenants", "Transfer all rented properties to Government", "Regulate agricultural land ceiling"], answer: 1 },
  { id: "q9", question: "Under the Tamil Nadu tenancy law, letting or taking premises on rent should generally be done by:", options: ["Oral promise", "Written tenancy agreement", "Mere payment of advance", "Verbal permission from neighbour"], answer: 1 },
  { id: "q10", question: "Which authority is connected with registration or information of a tenancy agreement under the Tamil Nadu tenancy law?", options: ["Rent Authority", "Election Commission", "Labour Court", "Motor Accident Claims Tribunal"], answer: 0 },
  { id: "q11", question: "The Tamil Nadu Land Reforms (Fixation of Ceiling on Land) Act 1961 was mainly enacted to reduce:", options: ["Court fees", "Concentration of agricultural land in the hands of few persons", "Criminal offences", "Income-tax rates"], answer: 1 },
  { id: "q12", question: "Under the Tamil Nadu Land Reforms Act, ‘ceiling area’ means:", options: ["Maximum extent of land a person may lawfully hold under the Act", "Roof area of a building", "Area of a rented shop", "Municipal road area"], answer: 0 },
  { id: "q13", question: "Land held beyond the ceiling limit is generally called:", options: ["Patta land", "Surplus land", "Road land", "House site only"], answer: 1 },
  { id: "q14", question: "Under the Transfer of Property Act, 1882, ‘transfer of property’ mainly means:", options: ["Transfer by will after death", "Transfer by a living person to another living person", "Confiscation by Government", "Attachment by Court"], answer: 1 },
  { id: "q15", question: "Which of the following generally cannot be transferred under the Transfer of Property Act?", options: ["House", "Agricultural land", "Mere right to sue", "Leasehold right"], answer: 2 },
  { id: "q16", question: "A sale deed condition saying ‘the buyer shall never sell the property to anyone’ is generally:", options: ["Valid absolutely", "Void as a restraint on alienation", "A criminal offence", "A mortgage"], answer: 1 },
  { id: "q17", question: "A mortgage is a transfer of interest in specific immovable property mainly for:", options: ["Gift", "Security for payment of debt or performance of obligation", "Adoption", "Partition"], answer: 1 },
  { id: "q18", question: "Under the Indian Stamp Act 1899, taking custody of an insufficiently stamped document by an authority is called:", options: ["Registration", "Mutation", "Impounding", "Execution"], answer: 2 },
  { id: "q19", question: "A lease under the Transfer of Property Act is a transfer of:", options: ["Ownership forever", "Right to enjoy immovable property for a certain time or in perpetuity", "Right to sue only", "Right to inherit property"], answer: 1 },
  { id: "q20", question: "Specific performance means:", options: ["Punishing the accused", "Compelling actual performance of a contract", "Cancelling all documents automatically", "Granting divorce"], answer: 1 },
];

export const PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT = 8;

export const selectPropertyLawAssessmentQuestions = () => {
  const shuffled = [...propertyLawAssessment];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT);
};
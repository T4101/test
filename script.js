/* ============================================================
   M&N FORENSICS — SHARED SCRIPT
   ============================================================ */

/* ------------------------------------------------------------
   1. SERVICE MODAL CONTENT
      Five case files — one per PDF unit.
   ------------------------------------------------------------ */
const SERVICE_CONTENT = {

  /* ----------------------------------------------------------
     CASE FILE 01 — Crime Scene Investigation Unit
  ---------------------------------------------------------- */
  "crime-scene": {
    caseNo: "CASE FILE NO. 01",
    icon: "fa-magnifying-glass",
    title: "Crime Scene Investigation Unit",
    intro: "Scientific Scene Interpretation. Evidence Integrity. Justice Through Forensic Excellence.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, our Crime Scene Investigation Unit provides professional medico-legal and forensic crime scene services focused on the scientific recognition, documentation, recovery, preservation, interpretation, and reconstruction of forensic evidence.\n\nCrime scenes represent the foundation of forensic investigation. Every scene contains critical physical, biological, environmental, and trace evidence capable of assisting in reconstructing events, identifying individuals, establishing associations, and supporting judicial outcomes. The quality of crime scene processing directly influences the integrity of forensic findings and ultimately impacts the administration of justice.\n\nOur multidisciplinary forensic approach integrates crime scene science with forensic pathology support, forensic anthropology, forensic genetics, forensic toxicology, entomology, bloodstain pattern analysis, decomposition science, and trace evidence interpretation to ensure comprehensive scene reconstruction and scientifically defensible conclusions.",
    sections: [
      {
        heading: "Specialized Crime Scene Investigation Services",
        text: "Our Crime Scene Investigation Unit provides:",
        list: [
          "1. Comprehensive crime scene processing",
          "2. Medico-legal death scene investigation",
          "3. Bloodstain pattern interpretation and reconstruction",
          "4. Trace evidence recognition and recovery",
          "5. Forensic entomology evidence collection",
          "6. Biological evidence recovery and preservation",
          "7. Human remains recovery and scene documentation",
          "8. Shooting and violent crime scene reconstruction",
          "9. Decomposition scene investigations",
          "10. Buried and concealed remains scene processing",
          "11. Disaster victim recovery support",
          "12. Scene mapping, photography, and evidence documentation",
          "13. Chain-of-custody management",
          "14. Expert forensic reporting and courtroom testimony",
          "15. Independent forensic scene review and consultation"
        ]
      },
      {
        heading: "Bloodstain Pattern Analysis and Crime Scene Reconstruction",
        text: "Bloodstain pattern analysis represents one of the most critical disciplines within crime scene investigation. Proper interpretation of bloodstain patterns assists in reconstructing mechanisms of injury, movement during violent events, sequence of actions, positions of individuals, and possible weapons involved.\n\nOur expertise includes:",
        list: [
          "1. Interpretation of impact patterns",
          "2. Cast-off pattern analysis",
          "3. Passive and transfer stain interpretation",
          "4. Arterial and projected blood pattern analysis",
          "5. Area of origin assessment",
          "6. Bloodstain distribution analysis",
          "7. Scene reconstruction and event sequencing"
        ]
      },
      {
        heading: "",
        text: "We recognize that bloodstain evidence must be interpreted scientifically and objectively. Incorrect interpretation can result in serious investigative errors and may contribute to miscarriages of justice. For this reason, our analyses emphasize evidence-based methodology, scene context evaluation, and careful scientific interpretation.\n\nOur approach integrates bloodstain interpretation with pathology findings, entomological activity, trace evidence distribution, and overall scene dynamics to produce reliable forensic conclusions."
      },
      {
        heading: "Trace Evidence Recovery and Interpretation",
        text: "Trace evidence often provides critical associative and reconstructive information that may otherwise remain undetected. Small particles transferred during contact or activity can establish links between individuals, objects, locations, and events.\n\nOur trace evidence services include recovery and documentation of:",
        list: [
          "1. Hair and fibres",
          "2. Soil and environmental material",
          "3. Glass fragments",
          "4. Paint and particulate matter",
          "5. Biological residues",
          "6. Gunshot-related trace evidence"
        ]
      },
      {
        heading: "Forensic Entomology Evidence Recovery",
        text: "Insect activity associated with human remains and decomposition scenes provides valuable medico-legal and reconstructive information. Proper recognition and recovery of entomological evidence is essential in advanced decomposition investigations.\n\nOur forensic entomology-related scene services include:",
        list: [
          "1. Recovery of insect evidence from human remains",
          "2. Documentation of insect colonization patterns",
          "3. Collection of larvae, pupae, and adult specimens",
          "4. Environmental and temperature documentation",
          "5. Preservation of entomological evidence",
          "6. Interpretation support for postmortem interval estimation",
          "7. Correlation of insect activity with decomposition stages"
        ]
      },
      {
        heading: "",
        text: "Entomological evidence may assist in:",
        list: [
          "1. Estimating postmortem intervals",
          "2. Identifying body movement or concealment",
          "3. Supporting scene reconstruction",
          "4. Interpreting decomposition-related artifacts",
          "5. Clarifying timelines relevant to criminal investigations"
        ]
      },
      {
        heading: "",
        text: "Our specialized interest in decomposition science and forensic entomology strengthens our ability to investigate complex medico-legal scenes involving advanced decomposition."
      },
      {
        heading: "Importance of Proper Crime Scene Investigation",
        text: "Every crime scene is unique and scientifically sensitive. Improper scene handling, contamination, overlooked trace evidence, or inaccurate interpretation may compromise investigations and judicial outcomes.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, we emphasize:",
        list: [
          "1. Scientific integrity",
          "2. Objective evidence interpretation",
          "3. Proper evidence preservation",
          "4. Methodical documentation",
          "5. Multidisciplinary forensic collaboration",
          "6. Ethical forensic practice",
          "7. Internationally aligned investigative standards"
        ]
      },
      {
        heading: "",
        text: "Our goal is not merely evidence collection, but scientifically accurate reconstruction capable of withstanding professional scrutiny and legal examination."
      },
      {
        heading: "Commitment to Justice and Scientific Integrity",
        text: "We recognize that forensic evidence influences investigative decisions, legal proceedings, and ultimately the lives of individuals and families. Our commitment is therefore directed toward delivering reliable, objective, and scientifically defensible forensic scene investigations that support justice while minimizing the risk of investigative error and miscarriage of justice."
      },
      {
        heading: "Why Choose M&N Forensics and Death Investigations Consultants",
        text: "Our Crime Scene Investigation Unit combines:",
        list: [
          "1. Extensive medico-legal investigative experience",
          "2. Advanced forensic scientific training",
          "3. Specialized expertise in decomposition scenes",
          "4. Bloodstain pattern interpretation",
          "5. Forensic entomology and trace evidence expertise",
          "6. Human remains recovery capabilities",
          "7. Multidisciplinary forensic integration",
          "8. Professional courtroom and expert witness experience"
        ]
      },
      {
        heading: "",
        text: "We are committed to delivering professional forensic scene investigation services grounded in science, ethics, and evidentiary integrity."
      },
      {
        heading: "Our Mission",
        text: "\"To preserve truth at the scene through scientific investigation, objective evidence interpretation, and professional forensic excellence.\""
      }
    ]
  },

  /* ----------------------------------------------------------
     CASE FILE 02 — DNA Forensics & Forensic Genetics Unit
  ---------------------------------------------------------- */
  "dna-forensics": {
    caseNo: "CASE FILE NO. 02",
    icon: "fa-dna",
    title: "DNA Forensics & Forensic Genetics Unit",
    intro: "Advancing Justice Through Molecular Science.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, our DNA Forensics and Forensic Genetics Unit provides advanced forensic genetic consultation and scientific support services focused on the identification, interpretation, preservation, and forensic application of biological evidence within medico-legal and criminal investigations.\n\nDNA evidence has transformed modern forensic science by providing powerful scientific tools capable of linking individuals to crime scenes, identifying unknown human remains, resolving kinship disputes, supporting missing persons investigations, and assisting judicial systems through objective scientific interpretation.\n\nOur multidisciplinary forensic approach combines forensic genetics, molecular biology, crime scene investigation, forensic anthropology, trace evidence interpretation, and medico-legal investigation to provide scientifically defensible and legally reliable forensic conclusions.",
    sections: [
      {
        heading: "Specialized DNA Forensic Services",
        text: "Our DNA Forensics Unit provides:",
        list: [
          "— DNA evidence consultation and interpretation",
          "— Human identification support",
          "— Missing persons and kinship investigations",
          "— Biological evidence recovery guidance",
          "— DNA sampling strategy consultation",
          "— Forensic genetics case review",
          "— Crime scene biological evidence assessment",
          "— Touch DNA interpretation support",
          "— Degraded and low-template DNA consultation",
          "— Disaster victim identification support",
          "— DNA-related chain-of-custody assessment",
          "— Forensic laboratory quality assurance consultation",
          "— Expert forensic reporting and courtroom testimony",
          "— Independent forensic review of DNA evidence"
        ]
      },
      {
        heading: "DNA Evidence and Crime Scene Interpretation",
        text: "DNA evidence represents one of the most sensitive and scientifically significant forms of forensic evidence. Proper recognition, collection, preservation, interpretation, and contextual evaluation are essential to maintaining evidentiary reliability and preventing analytical errors.\n\nOur approach emphasizes:",
        list: [
          "— Scientific integrity",
          "— Contamination prevention",
          "— Contextual interpretation of DNA findings",
          "— Proper evidence handling",
          "— Objective and evidence-based conclusions"
        ]
      },
      {
        heading: "",
        text: "We recognize that DNA evidence should never be interpreted in isolation. Instead, it must be evaluated together with crime scene findings, bloodstain patterns, trace evidence, pathology findings, decomposition processes, and investigative context to ensure accurate forensic interpretation."
      },
      {
        heading: "Touch DNA and Low-Level DNA Evidence",
        text: "Modern forensic science has demonstrated that individuals may deposit minute quantities of DNA through simple contact with objects, surfaces, clothing, weapons, or environmental materials. This form of evidence, commonly referred to as Touch DNA, has become increasingly important in forensic investigations.\n\nTouch DNA evidence may assist in:",
        list: [
          "— Associating individuals with objects or locations",
          "— Supporting crime scene reconstruction",
          "— Identifying potential contributors to evidence",
          "— Linking suspects, victims, and environments",
          "— Assisting investigations where visible biological evidence is absent"
        ]
      },
      {
        heading: "",
        text: "However, low-template and touch DNA evidence require careful scientific interpretation due to the increased risks associated with:",
        list: [
          "— Secondary transfer",
          "— Environmental contamination",
          "— DNA persistence and background DNA",
          "— Mixed DNA profiles",
          "— Stochastic effects in low-template samples"
        ]
      },
      {
        heading: "",
        text: "At M&N Forensics and Death Investigations Consultants (Pty) Ltd, we emphasize scientifically responsible interpretation of touch DNA evidence to avoid overstating evidentiary significance and to minimize the risk of wrongful conclusions or miscarriage of justice.\n\nOur forensic philosophy recognizes that DNA evidence is highly powerful, but its true value depends on proper contextual interpretation and scientifically defensible evaluation."
      },
      {
        heading: "Human Identification and Forensic Genetics",
        text: "Our DNA Forensics Unit supports human identification investigations involving:",
        list: [
          "— Unknown human remains",
          "— Decomposed and skeletonized remains",
          "— Burnt and fragmented remains",
          "— Missing persons investigations",
          "— Disaster victim identification",
          "— Kinship and familial analysis",
          "— Biological relationship investigations"
        ]
      },
      {
        heading: "",
        text: "We maintain specialized interest in the integration of forensic genetics with forensic anthropology, forensic entomology, and medico-legal death investigation to strengthen identification outcomes in complex forensic cases."
      },
      {
        heading: "Quality Assurance and Scientific Reliability",
        text: "Forensic genetics requires strict adherence to internationally recognized scientific and quality standards. Our services emphasize:",
        list: [
          "— Evidence integrity and chain-of-custody preservation",
          "— Quality assurance principles",
          "— Objective interpretation methodologies",
          "— Scientific transparency",
          "— Documentation and traceability",
          "— Ethical forensic practice",
          "— Laboratory and procedural quality assessment"
        ]
      },
      {
        heading: "",
        text: "We recognize the profound legal and humanitarian implications associated with DNA evidence and remain committed to maintaining the highest professional and scientific standards."
      },
      {
        heading: "DNA Evidence and the Prevention of Miscarriage of Justice",
        text: "DNA evidence possesses immense evidentiary power within legal systems. However, improper collection, contamination, misinterpretation, statistical misunderstanding, or overstatement of findings may lead to wrongful implications or miscarriages of justice.\n\nOur role is therefore focused not only on forensic identification and interpretation, but also on:",
        list: [
          "— Promoting scientifically responsible evidence evaluation",
          "— Ensuring objective interpretation of genetic findings",
          "— Supporting accurate judicial understanding of DNA evidence",
          "— Assisting legal professionals with forensic genetics interpretation",
          "— Providing independent scientific review when necessary"
        ]
      },
      {
        heading: "",
        text: "We remain committed to using forensic genetics responsibly in support of truth, justice, and scientifically sound legal outcomes."
      },
      {
        heading: "Why Choose M&N Forensics and Death Investigations Consultants",
        text: "Our DNA Forensics Unit combines:",
        list: [
          "— Advanced academic training in forensic genetics",
          "— Practical medico-legal investigative experience",
          "— Expertise in decomposition-related investigations",
          "— Understanding of low-template and touch DNA interpretation",
          "— Multidisciplinary forensic integration",
          "— Scientific and evidence-based methodologies",
          "— Professional courtroom and expert witness experience",
          "— Commitment to ethical and objective forensic practice"
        ]
      },
      {
        heading: "",
        text: "We are dedicated to delivering professional forensic genetics consultation services that uphold scientific integrity, evidentiary reliability, and the pursuit of justice."
      },
      {
        heading: "Our Mission",
        text: "\"To advance justice through responsible forensic genetics, scientific integrity, and objective interpretation of biological evidence.\""
      }
    ]
  },

  /* ----------------------------------------------------------
     CASE FILE 03 — Forensic Toxicology Unit
  ---------------------------------------------------------- */
  "forensic-toxicology": {
    caseNo: "CASE FILE NO. 03",
    icon: "fa-flask",
    title: "Forensic Toxicology Unit",
    intro: "Scientific Detection. Objective Interpretation. Medico-Legal Clarity.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, our Forensic Toxicology Unit provides specialized medico-legal and scientific consultation services focused on the detection, interpretation, and evaluation of drugs, alcohol, poisons, toxins, chemicals, and environmental contaminants in forensic and investigative contexts.\n\nForensic toxicology plays a critical role in modern criminal investigations, medico-legal death investigations, public safety assessments, workplace investigations, environmental exposure evaluations, and judicial proceedings. The interpretation of toxicological findings often provides essential scientific insight into impairment, poisoning, intoxication, exposure, physiological effects, and potential cause or contribution to death.\n\nOur multidisciplinary approach integrates forensic toxicology with forensic pathology support, crime scene investigation, decomposition science, forensic anthropology, and medico-legal investigative interpretation to provide comprehensive and scientifically defensible forensic conclusions.",
    sections: [
      {
        heading: "Specialized Forensic Toxicology Services",
        text: "Our Forensic Toxicology Unit provides:",
        list: [
          "— Forensic toxicology consultation and interpretation",
          "— Postmortem toxicology review",
          "— Blood alcohol analysis consultation",
          "— Alcohol-related impairment interpretation",
          "— Poisoning investigations support",
          "— Drug and toxic substance interpretation",
          "— Environmental contamination investigations",
          "— Biological sample interpretation",
          "— Toxicological case review and consultation",
          "— Crime scene toxicological evidence guidance",
          "— Decomposition-related toxicological interpretation",
          "— Medico-legal death investigation support",
          "— Independent toxicology evidence review",
          "— Expert forensic reporting and courtroom testimony"
        ]
      },
      {
        heading: "Blood Alcohol Analysis and Interpretation",
        text: "Blood alcohol analysis remains one of the most significant areas of forensic toxicology within both criminal and medico-legal investigations. Accurate interpretation of alcohol-related findings is essential in matters involving:",
        list: [
          "— Driving under the influence investigations",
          "— Impairment assessments",
          "— Occupational incidents",
          "— Violent crime investigations",
          "— Sudden and unexplained deaths",
          "— Medico-legal cause and manner of death evaluations"
        ]
      },
      {
        heading: "",
        text: "At M&N Forensics and Death Investigations Consultants (Pty) Ltd, we emphasize that blood alcohol findings must be scientifically interpreted within the broader medico-legal and investigative context.\n\nOur consultation services consider:",
        list: [
          "— Sampling procedures and specimen integrity",
          "— Timing and physiological interpretation",
          "— Postmortem alcohol production",
          "— Decomposition-related alcohol artifacts",
          "— Pharmacological and toxicological principles",
          "— Associated pathology and scene findings"
        ]
      },
      {
        heading: "",
        text: "We recognize that inaccurate interpretation of alcohol findings may significantly affect investigative conclusions and legal outcomes."
      },
      {
        heading: "Postmortem Toxicology and Poisoning Investigations",
        text: "Postmortem toxicology forms a critical component of medico-legal death investigation. Toxic substances, drugs, chemicals, or poisons may contribute directly or indirectly to death, impairment, behavioral changes, or physiological collapse.\n\nOur services assist in investigations involving:",
        list: [
          "— Suspected poisoning",
          "— Drug-related deaths",
          "— Toxic chemical exposure",
          "— Overdose investigations",
          "— Occupational toxic exposure",
          "— Sudden unexplained deaths",
          "— Environmental toxicological incidents",
          "— Complex decomposition cases"
        ]
      },
      {
        heading: "",
        text: "We recognize that interpretation of postmortem toxicological findings requires careful scientific consideration due to:",
        list: [
          "— Postmortem redistribution",
          "— Decomposition effects",
          "— Specimen degradation",
          "— Environmental contamination",
          "— Drug interactions",
          "— Physiological and pathological variables"
        ]
      },
      {
        heading: "",
        text: "Our multidisciplinary forensic approach assists in correlating toxicological findings with pathology observations, crime scene evidence, decomposition processes, and investigative circumstances."
      },
      {
        heading: "Environmental Contamination and Toxic Exposure",
        text: "Environmental toxicology investigations involve the scientific assessment of harmful substances within environmental or occupational settings that may affect human health, biological evidence, or medico-legal investigations.\n\nOur forensic toxicology services include consultation regarding:",
        list: [
          "— Chemical exposure investigations",
          "— Environmental contamination assessment",
          "— Occupational toxicological incidents",
          "— Hazardous substance interpretation",
          "— Biological and environmental sample correlation",
          "— Toxic exposure scene evaluation",
          "— Environmental evidence interpretation"
        ]
      },
      {
        heading: "",
        text: "We recognize the increasing importance of environmental toxicology in public health, occupational safety, forensic investigation, and medico-legal risk assessment."
      },
      {
        heading: "Scientific Integrity and Evidence Interpretation",
        text: "Toxicological evidence possesses significant scientific and legal implications. Improper interpretation, contamination, analytical limitations, or failure to consider contextual factors may result in inaccurate conclusions and potential miscarriages of justice.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, we emphasize:",
        list: [
          "— Objective and evidence-based interpretation",
          "— Scientific integrity and transparency",
          "— Contextual toxicological evaluation",
          "— Quality assurance principles",
          "— Proper evidence preservation and chain-of-custody",
          "— Ethical forensic practice",
          "— Medico-legal accuracy and defensibility"
        ]
      },
      {
        heading: "",
        text: "We are committed to ensuring that toxicological evidence is interpreted responsibly and scientifically within the broader investigative and legal framework."
      },
      {
        heading: "Integrated Medico-Legal Approach",
        text: "Our Forensic Toxicology Unit works collaboratively with:",
        list: [
          "— Crime scene investigators",
          "— Forensic pathologists",
          "— Forensic anthropologists",
          "— Legal professionals",
          "— Law enforcement agencies",
          "— Healthcare institutions"
        ]
      },
      {
        heading: "",
        text: "This multidisciplinary integration strengthens the interpretation of toxicological findings and enhances overall forensic reconstruction and medico-legal understanding."
      },
      {
        heading: "Why Choose M&N Forensics and Death Investigations Consultants",
        text: "Our Forensic Toxicology Unit combines:",
        list: [
          "— Advanced forensic scientific training",
          "— Medico-legal investigative experience",
          "— Understanding of decomposition-related toxicology",
          "— Expertise in blood alcohol interpretation",
          "— Multidisciplinary forensic integration",
          "— Scientific and evidence-based methodologies",
          "— Professional courtroom and expert witness experience",
          "— Commitment to ethical forensic practice and justice"
        ]
      },
      {
        heading: "",
        text: "We remain committed to delivering professional forensic toxicology consultation services grounded in scientific integrity, objectivity, and medico-legal excellence."
      },
      {
        heading: "Our Mission",
        text: "\"To provide scientifically reliable toxicological interpretation that advances truth, protects justice, and supports accurate medico-legal decision-making.\""
      }
    ]
  },

  /* ----------------------------------------------------------
     CASE FILE 04 — Corporate & Insurance Fraud Investigations Unit
  ---------------------------------------------------------- */
  "corporate-fraud": {
    caseNo: "CASE FILE NO. 04",
    icon: "fa-shield-halved",
    title: "Corporate & Insurance Fraud Investigations Unit",
    intro: "Scientific Integrity. Independent Review. Protection Against Fraud and Miscarriage of Justice.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, our Corporate and Insurance Fraud Investigations Unit provides specialized medico-legal and forensic scientific consultation services focused on the independent review, evaluation, and investigation of suspected fraudulent forensic, pathological, toxicological, and human identification-related matters.\n\nModern insurance and corporate fraud schemes increasingly involve the manipulation, falsification, or misinterpretation of forensic and medico-legal evidence. Such practices may result in fraudulent insurance claims, unlawful financial benefit, compromised criminal investigations, reputational damage, and miscarriages of justice.\n\nOur multidisciplinary forensic expertise enables us to independently evaluate scientific evidence, medico-legal findings, laboratory results, death investigations, and human identification processes using objective, evidence-based forensic methodologies.",
    sections: [
      {
        heading: "Specialized Corporate Investigation Services",
        text: "Our Corporate and Insurance Fraud Investigations Unit provides:",
        list: [
          "— Insurance fraud investigations support",
          "— Independent medico-legal case review",
          "— Review of disputed or suspicious postmortem findings",
          "— Autopsy report interpretation and verification",
          "— Forensic toxicology review and interpretation",
          "— Review of suspected falsified toxicology findings",
          "— DNA and forensic genetics evidence review",
          "— Evaluation of suspected falsified forensic genetic results",
          "— Human identification verification",
          "— Skeletal remains re-evaluation and identification support",
          "— Forensic anthropology and archaeology consultation",
          "— Corporate forensic risk consultation",
          "— Independent forensic laboratory review",
          "— Scientific evidence interpretation for legal proceedings",
          "— Expert forensic reporting and courtroom testimony"
        ]
      },
      {
        heading: "Independent Review of Medico-Legal and Postmortem Findings",
        text: "Postmortem examinations and autopsy findings often form the foundation of insurance determinations, criminal investigations, and judicial outcomes. Incorrect, manipulated, or misleading interpretations may significantly affect legal and financial decisions.\n\nOur forensic consultation services assist in:",
        list: [
          "— Reviewing disputed causes of death",
          "— Evaluating inconsistencies in autopsy findings",
          "— Assessing medico-legal interpretation accuracy",
          "— Identifying potential scientific discrepancies",
          "— Correlating pathology findings with scene evidence",
          "— Evaluating decomposition-related artifacts",
          "— Reviewing documentation and evidentiary integrity"
        ]
      },
      {
        heading: "",
        text: "We recognize the importance of objective forensic review in ensuring that medico-legal conclusions are scientifically defensible and legally reliable."
      },
      {
        heading: "Forensic Toxicology Review and Poisoning Investigations",
        text: "Toxicological evidence may significantly influence insurance claims, criminal liability, occupational investigations, and medico-legal conclusions. However, toxicological findings require careful scientific interpretation.\n\nOur services include:",
        list: [
          "— Independent review of toxicology reports",
          "— Evaluation of alcohol and drug-related findings",
          "— Assessment of suspected poisoning cases",
          "— Interpretation of postmortem toxicological results",
          "— Evaluation of contamination or specimen integrity concerns",
          "— Review of analytical and reporting inconsistencies",
          "— Correlation of toxicology with pathology and scene findings"
        ]
      },
      {
        heading: "",
        text: "We emphasize scientifically responsible interpretation of toxicological evidence to prevent wrongful conclusions and protect the integrity of judicial and insurance-related outcomes."
      },
      {
        heading: "DNA Forensics and Suspected Falsified Genetic Results",
        text: "Forensic genetics possesses immense evidentiary power in matters involving human identification, kinship, insurance disputes, and criminal investigations. Errors, contamination, deliberate manipulation, or improper interpretation of DNA evidence may result in severe legal and financial consequences.\n\nOur forensic genetics review services include:",
        list: [
          "— Independent DNA evidence interpretation",
          "— Review of forensic genetic reports",
          "— Assessment of low-template and touch DNA interpretation",
          "— Evaluation of contamination risks",
          "— Kinship and human identification review",
          "— Review of laboratory quality assurance procedures",
          "— Identification of scientific inconsistencies in genetic reporting"
        ]
      },
      {
        heading: "",
        text: "We remain committed to ensuring that forensic genetic evidence is scientifically reliable, ethically interpreted, and appropriately contextualized."
      },
      {
        heading: "Human Identification and Decomposed Remains Investigations",
        text: "Insurance fraud and identity-related investigations may involve decomposed, burnt, skeletonized, fragmented, or otherwise unrecognizable human remains. Accurate human identification in such cases requires multidisciplinary forensic expertise.\n\nOur specialized services include:",
        list: [
          "— Forensic anthropology consultation",
          "— Skeletal remains analysis",
          "— Human identification verification",
          "— Recovery and interpretation of decomposed remains",
          "— Biological profile estimation",
          "— DNA-assisted identification consultation",
          "— Forensic archaeology recovery support",
          "— Decomposition and taphonomic assessment"
        ]
      },
      {
        heading: "",
        text: "Our expertise in decomposition science, forensic anthropology, and forensic genetics strengthens our ability to investigate complex identity-related medico-legal matters."
      },
      {
        heading: "Scientific Integrity and the Prevention of Miscarriage of Justice",
        text: "At M&N Forensics and Death Investigations Consultants (Pty) Ltd, we recognize that forensic evidence carries profound legal, financial, and humanitarian implications.\n\nImproper forensic interpretation, falsified findings, contamination, negligence, or manipulation of scientific evidence may:",
        list: [
          "— Compromise judicial outcomes",
          "— Enable insurance fraud",
          "— Wrongfully implicate individuals",
          "— Prevent accurate identification of the deceased",
          "— Undermine public trust in forensic systems",
          "— Contribute to miscarriages of justice"
        ]
      },
      {
        heading: "",
        text: "Our mission is therefore grounded in:",
        list: [
          "— Independent scientific review",
          "— Objective forensic interpretation",
          "— Ethical forensic practice",
          "— Evidence-based analysis",
          "— Transparency and scientific accountability",
          "— Professional integrity and confidentiality"
        ]
      },
      {
        heading: "Multidisciplinary Forensic Expertise",
        text: "Our Corporate Investigations Unit integrates expertise from:",
        list: [
          "— Forensic genetics",
          "— Crime scene investigation",
          "— Forensic toxicology",
          "— Forensic anthropology and archaeology",
          "— Medico-legal death investigation",
          "— Decomposition science and forensic taphonomy",
          "— Laboratory quality assurance and auditing"
        ]
      },
      {
        heading: "",
        text: "This multidisciplinary approach enables comprehensive evaluation of complex forensic and insurance-related investigations."
      },
      {
        heading: "Why Choose M&N Forensics and Death Investigations Consultants",
        text: "Our Corporate and Insurance Fraud Investigations Unit combines:",
        list: [
          "— Advanced forensic scientific expertise",
          "— Practical medico-legal investigative experience",
          "— Independent and objective scientific review",
          "— Understanding of complex decomposition cases",
          "— Expertise in forensic evidence interpretation",
          "— Courtroom and expert witness experience",
          "— Ethical and confidential practice",
          "— Commitment to scientific integrity and justice"
        ]
      },
      {
        heading: "",
        text: "We are dedicated to providing professional forensic consultation services that protect institutional integrity, strengthen evidentiary reliability, and support fair and scientifically defensible outcomes."
      },
      {
        heading: "Our Mission",
        text: "\"To protect justice, institutional integrity, and scientific truth through independent forensic investigation and objective medico-legal review.\""
      }
    ]
  },

  /* ----------------------------------------------------------
     CASE FILE 05 — Quality Assurance & Laboratory Auditing Unit
  ---------------------------------------------------------- */
  "quality-assurance": {
    caseNo: "CASE FILE NO. 05",
    icon: "fa-microscope",
    title: "Quality Assurance & Laboratory Auditing Unit",
    intro: "Scientific Integrity. International Standards. Laboratory Excellence.\n\nAt M&N Forensics and Death Investigations Consultants (Pty) Ltd, our Quality Assurance and Laboratory Auditing Unit provides specialized scientific quality management, laboratory auditing, and ISO compliance consultation services designed to strengthen laboratory reliability, technical competence, evidentiary integrity, and international standardization.\n\nModern forensic and analytical laboratories operate within highly sensitive scientific and legal environments where accuracy, traceability, reliability, reproducibility, and procedural integrity are essential. Failure to maintain recognized quality standards may compromise scientific findings, undermine judicial processes, affect accreditation status, and contribute to serious institutional and legal consequences.\n\nOur services are designed to assist forensic laboratories, medico-legal facilities, analytical laboratories, academic institutions, healthcare laboratories, law enforcement agencies, and scientific organizations in achieving and maintaining internationally recognized quality and operational standards.",
    sections: [
      {
        heading: "Specialized Quality Assurance Services",
        text: "Our Quality Assurance and Laboratory Auditing Unit provides:",
        list: [
          "— Laboratory quality management consultation",
          "— ISO compliance assessment and support",
          "— Internal laboratory auditing",
          "— Forensic laboratory systems review",
          "— Quality assurance program development",
          "— Standard operating procedures (SOPs) review and development",
          "— Technical and scientific documentation assessment",
          "— Chain-of-custody systems evaluation",
          "— Evidence handling and traceability assessment",
          "— Laboratory workflow and process evaluation",
          "— Corrective and preventive action (CAPA) consultation",
          "— Risk assessment and quality improvement strategies",
          "— Training in laboratory quality systems",
          "— Accreditation preparedness consultation",
          "— Independent scientific and procedural review",
          "— Medico-legal laboratory auditing support"
        ]
      },
      {
        heading: "ISO Compliance and International Standards",
        text: "Internationally recognized laboratory standards form the foundation of reliable scientific practice and defensible forensic analysis. Our services emphasize alignment with internationally accepted quality frameworks and laboratory management principles relevant to forensic, analytical, and scientific laboratories.\n\nWe provide consultation and support relating to:",
        list: [
          "— ISO-based laboratory quality systems",
          "— Technical competence and documentation",
          "— Method validation and verification principles",
          "— Traceability and evidence integrity",
          "— Quality control and quality assurance procedures",
          "— Laboratory record management",
          "— Equipment monitoring and maintenance systems",
          "— Personnel competency assessment frameworks",
          "— Non-conformance identification and corrective action systems"
        ]
      },
      {
        heading: "",
        text: "Our goal is to strengthen scientific reliability, operational consistency, and institutional credibility through effective quality management practices."
      },
      {
        heading: "Forensic Laboratory Auditing",
        text: "Forensic laboratories operate within uniquely sensitive medico-legal environments where analytical findings may directly influence criminal investigations, judicial outcomes, human identification, public safety, and institutional accountability.\n\nOur forensic laboratory auditing services include evaluation of:",
        list: [
          "— Evidence handling procedures",
          "— Chain-of-custody systems",
          "— Documentation integrity",
          "— Sample management and traceability",
          "— Laboratory workflow processes",
          "— Analytical reporting practices",
          "— Quality assurance implementation",
          "— Internal quality control systems",
          "— Scientific record maintenance",
          "— Laboratory compliance practices"
        ]
      },
      {
        heading: "",
        text: "We recognize that weaknesses within forensic laboratory systems may contribute to analytical errors, evidentiary compromise, delayed investigations, or miscarriages of justice. Our auditing philosophy therefore emphasizes scientific integrity, accountability, procedural transparency, and continual quality improvement."
      },
      {
        heading: "Standard Operating Procedures and Documentation Systems",
        text: "Properly developed and implemented Standard Operating Procedures (SOPs) are essential to laboratory consistency, reproducibility, technical competence, and legal defensibility.\n\nOur services assist laboratories in:",
        list: [
          "— SOP development and review",
          "— Technical procedure standardization",
          "— Workflow documentation",
          "— Quality manual development",
          "— Policy and procedural alignment",
          "— Documentation control systems",
          "— Corrective action documentation",
          "— Scientific record management"
        ]
      },
      {
        heading: "",
        text: "We emphasize the importance of clear, scientifically accurate, and operationally effective procedural documentation aligned with internationally recognized laboratory practices."
      },
      {
        heading: "Scientific Integrity and Evidentiary Reliability",
        text: "At M&N Forensics and Death Investigations Consultants (Pty) Ltd, we recognize that laboratory findings often influence:",
        list: [
          "— Criminal investigations",
          "— Courtroom proceedings",
          "— Human identification",
          "— Toxicological interpretation",
          "— DNA evidence evaluation",
          "— Public health investigations",
          "— Institutional decision-making",
          "— Insurance and medico-legal determinations"
        ]
      },
      {
        heading: "",
        text: "Scientific errors, contamination, inadequate quality systems, poor documentation, or non-compliance with recognized standards may significantly compromise evidentiary reliability and institutional credibility.\n\nOur mission is therefore focused on strengthening:",
        list: [
          "— Scientific accuracy",
          "— Quality assurance culture",
          "— Operational accountability",
          "— Technical competence",
          "— Procedural consistency",
          "— Evidence integrity",
          "— International best practices"
        ]
      },
      {
        heading: "Training and Capacity Development",
        text: "We provide professional training and advisory services aimed at strengthening laboratory personnel competency and institutional quality culture.\n\nTraining areas may include:",
        list: [
          "— Quality assurance principles",
          "— Internal auditing practices",
          "— ISO compliance awareness",
          "— Evidence management systems",
          "— Chain-of-custody procedures",
          "— Documentation and traceability",
          "— Non-conformance management",
          "— Corrective and preventive action systems",
          "— Scientific ethics and laboratory professionalism"
        ]
      },
      {
        heading: "Why Choose M&N Forensics and Death Investigations Consultants",
        text: "Our Quality Assurance and Laboratory Auditing Unit combines:",
        list: [
          "— Advanced forensic scientific expertise",
          "— Understanding of medico-legal laboratory environments",
          "— Experience in forensic and scientific quality systems",
          "— Knowledge of internationally recognized laboratory standards",
          "— Practical understanding of forensic evidence management",
          "— Scientific and evidence-based auditing methodologies",
          "— Commitment to ethical and objective professional practice"
        ]
      },
      {
        heading: "",
        text: "We remain committed to assisting laboratories and institutions in strengthening scientific excellence, accreditation readiness, evidentiary reliability, and operational integrity."
      },
      {
        heading: "Our Mission",
        text: "\"To strengthen scientific integrity and laboratory excellence through internationally aligned quality assurance, objective auditing, and professional forensic standards.\""
      }
    ]
  }

};


/* ------------------------------------------------------------
   2. MOBILE NAV TOGGLE
   ------------------------------------------------------------ */
function initNav(){
  const toggle  = document.querySelector('.nav-toggle');
  const nav     = document.querySelector('.main-nav');
  const overlay = document.querySelector('.nav-overlay');
  if(!toggle || !nav) return;

  function closeNav(){
    nav.classList.remove('open');
    overlay && overlay.classList.remove('open');
  }

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    overlay && overlay.classList.toggle('open');
  });

  overlay && overlay.addEventListener('click', closeNav);
}


/* ------------------------------------------------------------
   3. SCROLL-REVEAL ANIMATIONS
   ------------------------------------------------------------ */
function initReveal(){
  const items = document.querySelectorAll('.reveal, .reveal-stagger');
  if(!('IntersectionObserver' in window) || items.length === 0){
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}


/* ------------------------------------------------------------
   4. SERVICE MODAL (popup "case file" boxes)
   ------------------------------------------------------------ */
function buildModalMarkup(){
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'serviceModal';
  overlay.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-header">
        <div class="modal-stamp">CONFIDENTIAL</div>
        <button class="modal-close" aria-label="Close">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="modal-header-inner">
          <div class="modal-case-no" id="modalCaseNo"></div>
          <h2 id="modalTitle"></h2>
        </div>
      </div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  `;
  document.body.appendChild(overlay);
  return overlay;
}

function openServiceModal(key){
  const data = SERVICE_CONTENT[key];
  if(!data) return;

  let overlay = document.getElementById('serviceModal');
  if(!overlay) overlay = buildModalMarkup();

  overlay.querySelector('#modalCaseNo').textContent = data.caseNo;
  overlay.querySelector('#modalTitle').textContent  = data.title;

  const body = overlay.querySelector('#modalBody');

  /* Render \n\n as paragraph breaks, \n as line breaks */
  function toHtml(str){
    return str
      .split('\n\n')
      .map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  let html = `<div class="gold-line"></div>${toHtml(data.intro)}`;

  data.sections.forEach(sec => {
    if(sec.heading) html += `<h3>${sec.heading}</h3>`;
    if(sec.text)    html += toHtml(sec.text);
    if(sec.list)    html += '<ul>' + sec.list.map(li => `<li>${li}</li>`).join('') + '</ul>';
  });

  html += `
    <div class="modal-footer-cta">
      <p>Have a case that needs this service?</p>
      <a href="contact.html" class="btn btn-primary">Request Consultation</a>
    </div>
  `;

  body.innerHTML = html;
  body.scrollTop = 0;

  overlay.classList.add('active');
  document.body.classList.add('modal-open');

  const closeBtn = overlay.querySelector('.modal-close');
  closeBtn.onclick = closeServiceModal;
  overlay.onclick = (e) => { if(e.target === overlay) closeServiceModal(); };
}

function closeServiceModal(){
  const overlay = document.getElementById('serviceModal');
  if(!overlay) return;
  overlay.classList.remove('active');
  document.body.classList.remove('modal-open');
}

function initServiceCards(){
  document.querySelectorAll('[data-service]').forEach(card => {
    card.addEventListener('click', () => openServiceModal(card.dataset.service));
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        openServiceModal(card.dataset.service);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeServiceModal();
  });
}


/* ------------------------------------------------------------
   5. FAQ ACCORDION
   ------------------------------------------------------------ */
function initFAQ(){
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if(!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if(other !== item){
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if(isOpen){
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}


/* ------------------------------------------------------------
   6. CONTACT FORM — saves to localStorage for admin dashboard
   ------------------------------------------------------------ */
function initContactForm(){
  const form    = document.querySelector('.contact-form');
  if(!form) return;
  const success = document.querySelector('.form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const entry = {
      id:      Date.now(),
      date:    new Date().toISOString(),
      name:    form.fname.value.trim(),
      email:   form.femail.value.trim(),
      phone:   form.fphone.value.trim(),
      service: form.fservice.value,
      subject: form.fsubject.value.trim(),
      message: form.fmessage.value.trim(),
      read:    false
    };

    try {
      const stored = JSON.parse(localStorage.getItem('mnf_messages') || '[]');
      stored.unshift(entry);
      localStorage.setItem('mnf_messages', JSON.stringify(stored));
    } catch(err){
      console.warn('Could not save message:', err);
    }

    if(success){
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });
}


/* ------------------------------------------------------------
   7. HEADER SHADOW ON SCROLL
   ------------------------------------------------------------ */
function initHeaderShadow(){
  const header = document.querySelector('header');
  if(!header) return;
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 4px 18px rgba(6,20,46,.08)'
      : 'none';
  });
}


/* ------------------------------------------------------------
   INIT
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initServiceCards();
  initFAQ();
  initContactForm();
  initHeaderShadow();
});

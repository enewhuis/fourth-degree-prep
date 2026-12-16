/* Content for Sir Knight Prep: a 7-day study aid for the Knights of Columbus Exemplification of Patriotism (Fourth Degree).
   Facts come from official Knights of Columbus documents (see SOURCES). Ceremony content is paraphrased; no ritual text is reproduced.
   Independent study aid, not an official product of the Order. */
(function () {
  // Q = [question, correct, wrong1, wrong2, wrong3, explanation]
  const BANK1 = [
    ["What is the Fourth Degree’s ceremony called?", "The Exemplification of Patriotism", "The Exemplification of Charity, Unity and Fraternity", "The Investiture of the Sword", "The Assembly Oath Night", "The Fourth Degree is the Order’s Patriotic Degree. Its ceremony is the Exemplification of Patriotism; the current version is the Revised Exemplification of Patriotism (#1354)."],
    ["What title does a man receive when he joins the Fourth Degree?", "Sir Knight", "Grand Knight", "Faithful Navigator", "Supreme Knight", "The ceremony ends with each candidate being dubbed a Fourth Degree Knight and bidden to rise as “Sir Knight.” Grand Knight and Faithful Navigator are offices, not titles of membership."],
    ["What is the local unit of the Fourth Degree called?", "An assembly", "A council", "A court", "A lodge", "Councils are the local units of the Order. Fourth Degree members also belong to an assembly, which draws on several councils."],
    ["What principle does the Fourth Degree add to charity, unity and fraternity?", "Patriotism", "Temperance", "Chivalry", "Hospitality", "The first three principles come from the Order’s early years. Patriotism was added with the Fourth Degree in 1900."],
    ["When the revised ceremony asks you to take the oath, how do you say it?", "Phrase by phrase, repeating after the Master, right hand raised", "From memory, alone at the podium", "By reading it silently and signing", "You do not take an oath", "The script has the Master lead the pledge and candidates repeat after him. It is also reviewed with you beforehand in the candidates’ room."],
    ["When did the revised Exemplification of Patriotism premiere?", "Feb. 22, 2025, at St. Patrick’s Cathedral in New York", "Feb. 22, 1900, at the Lenox Lyceum", "Oct. 12, 1992, in Santo Domingo", "Aug. 1, 2026, in Texas", "It premiered on the 125th anniversary of the first Fourth Degree exemplification. More than 650 candidates took part. The script was approved Oct. 12, 2024."],
    ["What is the preferred setting for the ceremony, according to the script?", "The sanctuary of the local cathedral, or a parish church", "A hotel ballroom", "A state capitol building", "The Supreme Council office in New Haven", "The host assembly is asked to seek the cathedral first. A church is preferred but not required; a dignified hall may be used."]
  ];
  const BANK2 = [
    ["What is the minimum age to apply for the Fourth Degree?", "Over 18", "Over 21", "Over 25", "There is no age rule", "Laws and Rules Governing the Fourth Degree, Section 25(a)(i)."],
    ["Which degree must you already hold, and in what standing?", "Third Degree, in good standing in your council", "First Degree, any standing", "Third Degree, with five years of membership", "Any degree, as long as you have a sponsor", "Section 25(a)(iii). The Faithful Comptroller checks this when you apply."],
    ["Which form do you use to apply?", "Form 4", "Form 100", "Form 185", "Form 1728", "Section 27: Third Degree members apply on the official Form 4, presented with the fee to the assembly’s Faithful Comptroller."],
    ["What is the citizenship rule?", "A citizen of the country where you live, unless the District Master grants permission", "A U.S. citizen only, no exceptions", "Any nationality, no rule", "Ten years of residence", "Section 25(a)(ii). With the District Master’s permission, a man may pledge allegiance to his country of citizenship instead."],
    ["Who examines an applicant’s qualifications before the assembly votes?", "An Admission Committee of seven, chaired by the Faithful Admiral", "The Supreme Master in person", "The parish pastor alone", "No one: application is automatic", "Section 28: the committee notifies the applicant to appear before it. Section 29: the assembly then votes by secret ballot."],
    ["Who sets the exemplification fee?", "The Board of Directors, annually", "Each candidate’s pastor", "The candidate himself", "The fee is fixed in the Laws forever", "Section 26: the Board sets it each April for the following year. Ask your assembly the current amount and what it covers."],
    ["What does the 2024 script say about social baldrics for candidates?", "They are no longer given to candidates in the revised ceremony", "Every candidate must buy and wear one", "Candidates receive a service baldric and sword", "They are worn over the uniform", "The Laws (2017 edition) say the fee includes a social baldric; the newer script says candidates no longer receive one. Ask your assembly what this year’s fee includes."]
  ];
  const BANK3 = [
    ["When was the first Fourth Degree exemplification held?", "Feb. 22, 1900, in New York City", "July 4, 1876, in Philadelphia", "Oct. 2, 1881, in New Haven", "Dec. 12, 1531, in Mexico City", "It honored George Washington’s birthday. About 1,000 candidates took part."],
    ["Which Supreme Knight appointed the committee to set up a patriotic degree?", "Edward L. Hearn, elected in 1899", "Carl Anderson, in 1999", "Patrick Kelly, in 2021", "James Mullen, in 1886", "The idea of a fourth degree was first discussed in 1886; Hearn acted on it after his election in 1899."],
    ["Which colony passed a 1649 law protecting the free exercise of religion for Christians?", "Maryland", "Massachusetts Bay", "Virginia", "New Netherland", "Catholic leaders made Maryland a refuge of toleration. The ceremony links it to the roots of the First Amendment."],
    ["Which Catholic governor oversaw New York’s 1683 Charter of Liberties?", "Thomas Dongan", "John Carroll", "Stephen Moylan", "John Barry", "The ceremony pairs Dongan’s charter with Maryland’s 1649 law as early monuments to religious liberty."],
    ["Who signed the Declaration of Independence as “of Carrollton”?", "Charles Carroll", "Daniel Carroll", "Archbishop John Carroll", "Thomas FitzSimons", "He added it so his pledge of fortune would be beyond doubt. His cousin John became the first Archbishop of Baltimore; Daniel Carroll signed the Constitution."],
    ["What did the Knights do for the national Columbus memorial in Washington, D.C.?", "Proposed it to Congress and marched in its 1912 dedication", "Paid for the Statue of Liberty", "Built Union Station", "Nothing: it predates the Order", "A brother Knight drafted the bill; more than 20,000 Knights marched at the dedication in front of Union Station."],
    ["Roughly how large is the Fourth Degree today, per the ceremony’s opening history?", "More than 350,000 Sir Knights in some 3,000 assemblies", "About 3,000 Sir Knights in 350 assemblies", "About 2 million Sir Knights", "Exactly 1,383 members", "1,383 is the total who took part in the first exemplification in 1900, counting the choir and police guides."]
  ];
  const BANK4 = [
    ["What does the oath first commit you to?", "Support the Constitution of the United States", "Obey every elected official", "Join the armed forces", "Vote for the Order’s candidates", "The oath opens with support for the Constitution, not loyalty to a person or party, a contrast the ceremony draws explicitly."],
    ["Which civic duty does the oath name about elections?", "Doing all you can to protect the integrity of the ballot", "Running for office within five years", "Campaigning for a party", "Avoiding politics entirely", "It also asks you to promote respect for law and order."],
    ["Besides civic duties, what does the oath ask about your faith?", "Practice it consistently and conduct yourself in public so as to bring credit to the Church", "Keep it strictly private and out of public life", "Convert your neighbors by law", "Nothing about faith", "The Master then reminds the new Knights to form their consciences and practice the whole faith with consistency."],
    ["According to the ceremony, where does the word patriotism come from?", "Greek patris and Latin patria: the land of one’s fathers", "Latin pater noster", "An English word for soldiering", "The name of a Roman general", "The ceremony also ties patriotism to the commandment to honor father and mother."],
    ["What danger does the ceremony say a true patriot guards against?", "Seeing only his own nation’s good without regard for others’ rights", "Learning foreign languages", "Traveling abroad", "Respecting other nations", "Authentic patriotism recognizes that citizens of other nations have the same right to love their countries."],
    ["Which words did the Knights’ advocacy help add to the Pledge of Allegiance in 1954?", "“under God”", "“with liberty”", "“indivisible”", "“of America”", "The ceremony presents this as a contrast with regimes that claim to control every part of life."],
    ["Whose words about religion and morality as “indispensable supports” does the ceremony quote?", "George Washington", "Abraham Lincoln", "John F. Kennedy", "Joseph Story", "Lincoln’s “with malice toward none” and Kennedy’s undelivered “watchmen on the walls” are quoted elsewhere in the ceremony."]
  ];
  const BANK5 = [
    ["What three symbols make up the Fourth Degree emblem?", "Cross, dove and globe", "Sword, anchor and shield", "Eagle, flag and torch", "Crown, key and book", "A dove over the Earth, mounted on a variation of the Crusader’s Cross (the Cross of Isabel), together pointing to the Holy Trinity."],
    ["In the emblem, what does the dove stand for?", "The Holy Spirit and peace", "Victory in war", "The Order’s founder", "The United States", "White signifies truth and purity; the blue globe, eternal hope; the red cross, a knight’s courage."],
    ["What cross does the Faithful Friar or Expositor of the Faith hold up?", "A replica of the Cross of the New Evangelization carried by St. John Paul II in 1992", "The cross from the Order’s first council chamber", "A processional cross from St. Peter’s", "A cross made of the 1900 candidates’ swords", "It recalls the cross Columbus is thought to have planted at San Salvador, and the ceremony links it to Constantine’s “In hoc signo vinces.”"],
    ["Which image of Mary is placed facing the candidates?", "Our Lady of Guadalupe", "Our Lady of Lourdes", "Our Lady of Fatima", "Our Lady of Czestochowa", "She is invoked as patroness of the Order while the Salve Regina plays softly."],
    ["Which mysteries of the rosary are you asked to pray often?", "The Luminous Mysteries", "Only the Sorrowful Mysteries", "None: the rosary is not mentioned", "Only the Joyful Mysteries", "They illuminate Christ’s public life, fitting a man who takes a more active part in the life of his nation."],
    ["Which military chaplain, a Medal of Honor recipient, is a Venerable of the Church?", "Emil Kapaun", "William Corby", "Pierre Gibault", "Francis Clement Kelley", "The ceremony also names Fathers O’Callahan, Capodanno and Watters, and Father John Washington of the USS Dorchester."],
    ["Which poet and brother Knight is honored with a video during the ceremony?", "Joyce Kilmer", "Walt Whitman", "Robert Frost", "Henry Longfellow", "His poem for fallen comrades in the First World War is followed by a moment of silence; he too was killed in France."]
  ];
  const BANK6 = [
    ["Who leads the candidates into the chamber?", "The District Marshal", "The Faithful Navigator of each candidate’s assembly", "Their wives", "The Cantor", "He returns to the candidates’ room once the degree team and dignitaries are in place."],
    ["Who presides over the Exemplification of Patriotism?", "The District Master", "The Grand Knight", "The parish pastor", "The Faithful Comptroller", "District Masters organize and run exemplifications. The Supreme Master, when present, is part of the team."],
    ["Which officer presides at assembly meetings?", "The Faithful Navigator", "The Faithful Purser", "The Faithful Scribe", "The Faithful Sentinel", "Laws Section 24. The Faithful Comptroller receives applications and fees; the Faithful Scribe keeps records."],
    ["Who presents the history lessons in the ceremony?", "The Historian", "The Cantor", "The Color Guard Commander", "The candidates themselves", "The Historian alternates with the Expositor of the Constitution and the Master. Candidates only listen."],
    ["What does the Cantor do?", "Leads the hymns from the song book", "Knights the candidates", "Collects the fees", "Reads the Laws", "The songs include America the Beautiful, Faith of Our Fathers, the national anthem and O God, Beyond All Praising."],
    ["Who may knight a candidate?", "Senior officers such as the Master, Former Masters, the Vice Supreme Master or a State Deputy", "Any Sir Knight in the room", "The candidate’s proposer", "Only the Pope", "The script lists Supreme Officers, Supreme Masters, Vice Supreme Masters, Masters, State Deputies and those who formerly held those offices."]
  ];
  const BANK7 = [
    ["What does the script give as the preferred attire for candidates?", "The current Fourth Degree uniform", "A tuxedo with a social baldric", "Business casual", "Any clothes; no guidance", "An appropriate alternative is a dark suit with a conservative tie, or a dress uniform for military, law enforcement or firefighters. Your assembly may add rules."],
    ["Can a candidate wear a tuxedo under the revised ceremony?", "No: the script says candidates may no longer wear a tuxedo", "Yes, it is preferred", "Only with a top hat", "Only if he is a priest", "This changed with the revised exemplification."],
    ["What happens in the candidates’ room before the ceremony?", "You receive the Fourth Degree lapel pin and review the oath and schedule", "You take a written exam", "You buy your uniform", "You elect assembly officers", "The Master also gives a short history of the degree and explains the emblem."],
    ["How are you knighted?", "Kneeling if able, a sword touches your right shoulder as you are dubbed", "You are handed a certificate in silence", "You sign a roll at the altar", "You stand and salute the colors", "The knighting officer then bids you arise as Sir Knight, using your first name. Bishops and priests stand."],
    ["When do you place your hand over your heart?", "When the colors are presented and retired", "During the knighting", "During the history lessons", "Never", "For the oath you raise your right hand instead."],
    ["What does the script recommend after the ceremony?", "Mass, then a reception and banquet for the new Sir Knights", "A written test", "An immediate assembly election", "Nothing", "Ideally the exemplification is followed by Mass, with time for confession beforehand, then a reception and banquet."],
    ["Who may come to watch?", "Family and friends: the script asks candidates to invite them", "No one but candidates", "Only Fourth Degree members", "Only clergy", "Families sit right behind the candidates and may even join you at the knighting if the District Master allows."]
  ];
  const BANKS = [BANK1, BANK2, BANK3, BANK4, BANK5, BANK6, BANK7];

  const DAYS = [
    {
      n: 1, title: "The big picture", minutes: "20 min",
      goal: "Know what the Fourth Degree is, what the ceremony is like, and exactly what you will be asked to do.",
      takeaways: [
        "The Fourth Degree is the Order’s optional Patriotic Degree. Members are called Sir Knights and belong to an assembly.",
        "The ceremony is the Revised Exemplification of Patriotism, premiered Feb. 22, 2025. It is a series of lessons on Catholic patriotism.",
        "Your part is simple: listen, stand and sit, sing from the song book, repeat the oath after the Master, and kneel to be knighted."],
      reading: [
        { h: "What the Fourth Degree is", p: [
          "When the Order was founded in 1882 its principles were charity, unity and fraternity. Patriotism was added in 1900 with a new degree meant to foster love of country and teach the duties of citizenship.",
          "Fourth Degree members hold the title Sir Knight and join a local assembly. Assemblies form the Color Corps and honor guards you see at church and civic events, and they run patriotic programs such as support for veterans. The degree is open to Third Degree members in good standing who wish to grow in Catholic patriotism."] },
        { h: "The revised ceremony", p: [
          "The ceremony has been completely revised for the first time in 125 years. It premiered on Feb. 22, 2025, at St. Patrick’s Cathedral in New York, where more than 650 candidates were knighted. The U.S. script (#1354) was approved Oct. 12, 2024.",
          "It is a solemn teaching ceremony with slides, video and music, built around the Declaration of Independence, the Constitution, the Catholic history of America, the flag, and the Faith. It ends with the oath and a knighting."] },
        { h: "What you will actually do", b: [
          "Gather in a candidates’ room, receive your Fourth Degree lapel pin, and review the oath and the day’s schedule.",
          "Process in behind the District Marshal and stand at your seat until everyone is in place.",
          "Put your hand over your heart for the colors, say the Pledge of Allegiance, and sing hymns from the song book.",
          "Sit for the lessons and stand when invited.",
          "Stand, turn to face your family and friends, raise your right hand and repeat the oath after the Master, phrase by phrase.",
          "Kneel, if you are able, to be dubbed a Sir Knight with a touch of a sword on the right shoulder."] },
        { h: "Nothing to memorize", p: [
          "The script gives candidates nothing to recite alone. The oath is read to you beforehand and then led line by line. The hymns and the McGivney prayer are printed in the song book. The script asks the degree team, not the candidates, to memorize or rehearse their parts."] },
        { h: "Where it happens", p: [
          "The script prefers the sanctuary of the local cathedral, or a parish church, and otherwise a dignified hall. The District Master organizes it with a host assembly. Ideally it is followed by Mass and then a reception and banquet for the new Sir Knights."] }
      ],
      practiceTitle: "Set your date and say why",
      practiceIntro: "Two quick jobs to start the week.",
      practice: [
        "Set your Exemplification date on the Today tab (or More → My Exemplification date). The countdown follows it.",
        "Write one or two sentences on why you are taking the Fourth Degree.",
        "Note any question for your assembly under More → Ask your assembly."],
      notes: [{ id: "why", label: "Why I am taking the Fourth Degree", ph: "In my own words…" }],
      checklist: ["Read the five readings", "Set my Exemplification date", "Wrote my “why”", "Quiz finished"]
    },
    {
      n: 2, title: "Eligibility, application and fee", minutes: "20 min",
      goal: "Know who may join, how the application works, and what the fee covers.",
      takeaways: [
        "Over 18, a citizen of your country (or with the District Master’s permission), a Third Degree member in good standing, and a practical Catholic in union with the Holy See.",
        "Apply on Form 4 with the fee, through the assembly’s Faithful Comptroller. An Admission Committee meets you, then the assembly votes.",
        "The Board sets the fee each year. The newer script says candidates no longer receive a social baldric, so ask what this year’s fee covers."],
      reading: [
        { h: "Who may apply", p: ["Under the Laws and Rules Governing the Fourth Degree (Article IX, Section 25), you may apply to any assembly if you are:"], ol: [
          "Over eighteen years of age.",
          "A citizen of the country in which you live. With permission of the District Master over the area where you claim citizenship, you may still join, and your pledge of allegiance is then to your country of citizenship.",
          "A Third Degree member in good standing in your council. (A former member readmitted to good standing may also qualify, if he was a Third Degree member for more than six months before losing standing.)",
          "A practical Catholic in union with the Holy See."] },
        { h: "How the application works", t: { cols: ["Step", "What happens"], rows: [
          ["1 · Form 4", "Fill in the official Form 4 and give it, with the fee, to the assembly’s Faithful Comptroller (Section 27)."],
          ["2 · Standing check", "The Comptroller confirms you are a Third Degree member in good standing, then passes it to the Faithful Navigator."],
          ["3 · Admission Committee", "Seven members chaired by the Faithful Admiral notify you to appear for an examination of your qualifications (Section 28)."],
          ["4 · Ballot", "The application is read at the next meeting and the assembly votes by secret ballot. You are elected unless more than half vote no (Section 29)."],
          ["5 · Exemplification", "You are scheduled for the next Exemplification of Patriotism in the district."]] } },
        { h: "Getting a Form 4", p: [
          "The Order’s recruiting guidance suggests each assembly appoint a liaison to its councils who carries the membership documents (Form 4) and knows upcoming exemplification dates. Ask your Grand Knight, Financial Secretary or your council’s Fourth Degree representative. You may join any assembly you choose (Section 18)."] },
        { h: "The fee and what it covers", p: [
          "The exemplification fee is set every April by the Board of Directors for the following year (Section 26). The 2017 edition of the Laws says it includes a social baldric, the Fourth Degree pin and one banquet ticket.",
          "The newer revised script (2024) says social baldrics are no longer given to candidates and should not be worn with the current uniform. Candidates do receive the lapel pin in the candidates’ room. Ask your assembly what this year’s fee includes, and whether the banquet is included."] },
        { h: "Your membership card", p: [
          "Your assembly issues a membership card signed by the Faithful Navigator and Faithful Comptroller (Section 31). To attend assembly meetings you show it together with your current Third Degree card, so keep your council dues paid too."] }
      ],
      practiceTitle: "Check your paperwork",
      practiceIntro: "Make sure nothing is holding up your application.",
      practice: [
        "Confirm your Form 4 is in and the fee is paid.",
        "Ask whether the Admission Committee wants to meet you, and when.",
        "Ask what this year’s fee covers: pin, banquet ticket, anything else.",
        "Check that your council dues are current."],
      notes: [{ id: "paper", label: "Paperwork status and who I talked to", ph: "Form 4 given to… on… · fee… · committee…" }],
      checklist: ["Read the readings and the steps table", "Checked my Form 4 and fee status", "Asked what the fee covers", "Quiz finished"]
    },
    {
      n: 3, title: "History: the degree and Catholic America", minutes: "25 min",
      goal: "Know the story of the Fourth Degree and the Catholic heritage the ceremony teaches.",
      takeaways: [
        "The first Fourth Degree exemplification was Feb. 22, 1900, in New York: about 1,000 candidates on Washington’s birthday.",
        "Catholics shaped religious liberty early: Maryland’s 1649 toleration law and New York’s 1683 Charter of Liberties.",
        "The Carrolls of Maryland stood at the founding: Charles signed the Declaration, Daniel the Constitution, John became the first Archbishop of Baltimore."],
      reading: [
        { h: "How the degree began", t: { cols: ["Date", "What happened"], rows: [
          ["1886", "A degree beyond charity, unity and fraternity is first discussed"],
          ["1899", "Supreme Knight Edward L. Hearn appoints a committee for a patriotic degree"],
          ["Feb. 22, 1900", "First exemplification, New York City, on Washington’s birthday: about 1,000 candidates; 1,383 taking part with choir and police guides"],
          ["1912", "Knights march at the dedication of the Columbus memorial in Washington, D.C., a memorial the Order proposed to Congress"],
          ["1954", "The Knights’ advocacy helps add “under God” to the Pledge of Allegiance"],
          ["Feb. 22, 2025", "Revised Exemplification of Patriotism premieres at St. Patrick’s Cathedral for the 125th anniversary"],
          ["Today", "More than 350,000 Sir Knights in some 3,000 assemblies"]] } },
        { h: "Columbus and the Catholic exploration of America", p: [
          "The Historian presents Columbus through President Taft’s 1912 dedication speech, which praised his faith and courage while acknowledging his failures as a governor of native peoples. St. John Paul II’s 1992 words in Santo Domingo recall that Columbus planted the cross in the New World. A short video then surveys Catholic explorers and the many American places named for the Faith."] },
        { h: "Religious liberty’s Catholic roots", p: [
          "The Expositor of the Constitution notes that free exercise of religion is the first right in the Bill of Rights. Maryland, a haven for Catholics under Lord Baltimore, passed a 1649 law that no Christian should be troubled for his religion. In 1683 New York’s Catholic governor, Thomas Dongan, oversaw the Charter of Liberties. The ceremony calls these two of the oldest monuments to religious liberty, and sees in them the roots of the First Amendment."] },
        { h: "Catholics at the founding", b: [
          "Charles Carroll signed the Declaration as “of Carrollton” so his pledge of fortune was beyond doubt; his proudest boast was having practiced his faith.",
          "His cousin John Carroll became the first Archbishop of Baltimore. Daniel Carroll signed the Constitution and served in the First Congress; the Capitol stands on land his family once owned.",
          "Others named include Commodore John Barry, Gen. Stephen Moylan, Col. John Fitzgerald, Col. Francis Vigo, Chief Joseph Orono of the Penobscot, and foreign allies such as Lafayette, Rochambeau, Kosciuszko and Pulaski."] },
        { h: "Why “Sir Knight”", p: [
          "The Historian explains that the Church has long honored a kind of layman of integrity and fortitude who defends the widow and orphan, his nation and his Church: a knight. Blessed Michael McGivney and the men of St. Mary’s in New Haven founded a new knighthood to bring charity, unity and brotherhood into American life, in the spirit of Lincoln’s “with malice toward none, with charity for all.”"] }
      ],
      practiceTitle: "Tell the story in 60 seconds",
      practiceIntro: "Out loud, with a timer. Four beats.",
      practice: [
        "When: Feb. 22, 1900, Washington’s birthday, New York.",
        "Why: to show Catholics are loyal to God and country, and to teach citizenship.",
        "Roots: Maryland 1649, Dongan 1683, the Carrolls.",
        "Now: a revised ceremony since 2025 and some 3,000 assemblies."],
      timer: 60,
      notes: [{ id: "story", label: "My 60-second version (key words only)", ph: "1900 · why · roots · now" }],
      checklist: ["Read the readings and the dates table", "Told the story aloud in about a minute", "Quiz finished"]
    },
    {
      n: 4, title: "Patriotism and the oath", minutes: "25 min",
      goal: "Understand what the ceremony means by Catholic patriotism, and what each part of the oath commits you to.",
      takeaways: [
        "Patriotism, from patris and patria, is love for what is great and good in your country, tied to honoring your father and mother.",
        "The oath: support the Constitution; learn and do your civic duties; protect honest elections and respect for law; live your faith consistently in public life.",
        "It is reviewed with you beforehand, then you repeat it after the Master with your right hand raised, facing your family."],
      reading: [
        { h: "What the ceremony means by patriotism", p: [
          "The Master explains that patriotism comes from the Greek patris and the Latin patria, the land of one’s fathers, and for a Christian it is linked to the commandment to honor father and mother. For an American it means commitment to principles of liberty, equality, individual rights and limited government set out in the Declaration and the Constitution.",
          "A Catholic patriot also understands that these principles come from an authority higher than the state, and that loyalty to country is tempered by reason, judgment and faith. The true patriot guards against seeing only his own nation’s good, and recognizes that people of every nation have the same right to love their country."] },
        { h: "The oath in plain words", p: ["This is a paraphrase, not the text. You will hear the exact words in the candidates’ room and repeat them after the Master. As a Catholic citizen and Knight of Columbus, you:"], ol: [
          "Swear to support the Constitution of the United States.",
          "Pledge to inform yourself fully about your duties as a citizen and to carry them out conscientiously for your country’s good, whatever it costs you personally.",
          "Pledge to do all you can to keep the ballot honest and to promote respect for law and order.",
          "Promise to practice your religion consistently and faithfully, and to conduct yourself in public life so that you bring credit to the Church, so that she may flourish and your country prosper, to the greater glory of God."] },
        { h: "Why an oath to a Constitution", p: [
          "The Expositor of the Constitution contrasts oaths sworn to a dictator or a party with American oaths, which are sworn to support and defend a form of free government. He holds up two scrolls representing the Declaration of Independence and the Constitution, and reads the Constitution’s preamble."] },
        { h: "After the oath", p: [
          "The Master reminds the new Knights that they have taken on the moral responsibility of a faithful Catholic to hear, receive and act on the Church’s teaching, to form their consciences in accordance with God’s truth, and to teach patriotism above all by their own example. The ceremony avoids partisan politics; the script even says political candidates for partisan office should not be invited to speak at the banquet."] },
        { h: "Words you will hear quoted", b: [
          "George Washington: religion and morality are indispensable supports of political prosperity.",
          "Abraham Lincoln: “with malice toward none, with charity for all.”",
          "Justice Joseph Story: a noble heritage can perish through the negligence of its keepers, the people.",
          "Sir Knight John F. Kennedy, in a speech he never delivered: Americans as “watchmen on the walls of world freedom.”"] }
      ],
      practiceTitle: "Make each pledge concrete",
      practiceIntro: "For each part of the oath, name one habit that backs it up.",
      practice: [
        "Constitution: when did you last read it? Pick one article or amendment to read this week.",
        "Civic duty: one way you will inform yourself on local issues.",
        "Ballot and law: are you registered, and do you vote in every election, including local ones?",
        "Faith in public: one way your faith shows in how you treat people at work or in your town."],
      notes: [
        { id: "civic", label: "My civic habit", ph: "e.g. read the local paper’s council coverage each week" },
        { id: "faithpublic", label: "My faith-in-public habit", ph: "e.g. …" }],
      checklist: ["Read the readings", "Wrote a habit for each pledge", "Read the Constitution’s preamble once", "Quiz finished"]
    },
    {
      n: 5, title: "Faith, heroes and symbols", minutes: "25 min",
      goal: "Know the emblem, the people the ceremony honors, and the faith lesson that closes it.",
      takeaways: [
        "The emblem: a dove over a globe on the Cross of Isabel. Red for courage, white for truth and purity, blue for hope.",
        "The ceremony honors Catholic chaplains and women religious; you stand in silence for Taps.",
        "The faith lesson: the Cross of the New Evangelization, Our Lady of Guadalupe, and a request to pray the Luminous Mysteries often."],
      reading: [
        { h: "The Fourth Degree emblem", p: [
          "In the candidates’ room the Master shows you the lapel pin before you receive it. It is a triad of cross, dove and globe. The dove, symbol of the Holy Spirit and of peace, hovers over the Earth; both rest on a variation of the Crusader’s Cross often called the Cross of Isabel. Together they point to the Holy Trinity.",
          "The red cross stands for a knight’s courage, with gold knobs for the eight Beatitudes; the white dove for truth and purity and God’s gift of freedom; the blue globe for the hope God the Father provides."] },
        { h: "Chaplains and soldiers", b: [
          "Joyce Kilmer, poet and brother Knight, killed in France in the First World War. A video of his poem for fallen comrades is followed by silence.",
          "Fr. Pierre Gibault, the “patriot priest” of the Revolution; Fr. William Corby, who gave absolution to the Irish Brigade at Gettysburg; Fr. Francis Clement Kelley in the Spanish-American War.",
          "Medal of Honor chaplains Fr. Joseph O’Callahan, Venerable Emil Kapaun, Fr. Vincent Capodanno and Fr. Charles Watters; Fr. John Washington of the USS Dorchester; and Fr. Henry Timothy Vakoc, who died of injuries received in Iraq.",
          "Everyone stands in silence while Taps is played."] },
        { h: "Charity at home", p: [
          "The Historian praises Catholic charity, the hospitals, orphanages and schools of the Gilded Age, the Society of St. Vincent de Paul and the Order itself, and especially women religious: Mother Joseph of the Sacred Heart, St. Frances Xavier Cabrini, St. Elizabeth Ann Seton, St. Rose Philippine Duchesne, St. Mother Theodore Guerin, St. Marianne Cope, St. Katharine Drexel, Mother Mary Elizabeth Lange and Sister Thea Bowman."] },
        { h: "The flag and unity", p: [
          "The Expositor of the Constitution speaks of E pluribus unum on the Great Seal and the Church’s role in uniting people of many languages, then reads President Reagan’s 1986 proclamation on the flag: red for courage, white for pure intentions, blue for vigilance and justice. Everyone stands for the national anthem."] },
        { h: "The final lesson: Cross and Mother", p: [
          "The Faithful Friar, or the Expositor of the Faith, holds up a replica of the Cross of the New Evangelization carried by St. John Paul II in 1992, recalling Constantine’s “In hoc signo vinces.” He then turns to the image of Our Lady of Guadalupe, patroness of the Order, as the Salve Regina plays softly, and recalls St. Juan Diego and St. Kateri Tekakwitha.",
          "Holding a rosary, he reminds you of the promise you made when you first joined the Order to carry the rosary and pray it often, and asks you to pray the Luminous Mysteries often, the mysteries of Christ’s public life."] }
      ],
      practiceTitle: "Pray the Luminous Mysteries",
      practiceIntro: "You will be asked to pray them often. Try one decade, or all five, today.",
      practice: [
        "1. The Baptism of the Lord.",
        "2. The Wedding at Cana.",
        "3. The Proclamation of the Kingdom.",
        "4. The Transfiguration.",
        "5. The Institution of the Eucharist."],
      notes: [{ id: "hero", label: "The hero or saint from today who speaks to me", ph: "Name, and why" }],
      checklist: ["Read the five readings", "Prayed at least one Luminous decade", "Wrote down a hero or saint", "Quiz finished"]
    },
    {
      n: 6, title: "Review and mock walkthrough", minutes: "30 min",
      goal: "Know who does what, and rehearse the whole ceremony step by step.",
      takeaways: [
        "The District Master runs the ceremony with a Historian, an Expositor of the Constitution, a Faithful Friar or Expositor of the Faith, a District Marshal and a Cantor.",
        "Your assembly is led by the Faithful Navigator; the Faithful Comptroller handles applications, fees and cards.",
        "Rehearse physically: hand on heart, stand, sit, raise your right hand, kneel."],
      reading: [
        { h: "Who runs the ceremony", t: { cols: ["Role", "What he does"], rows: [
          ["District Master", "Presides; organizes the exemplification with the host assembly; leads the oath"],
          ["District Marshal", "Leads you in, gives Color Corps commands, directs you to the knighting station"],
          ["Historian", "History lessons: Columbus, the founders, chaplains, charity, the meaning of “knight”"],
          ["Expositor of the Constitution", "The Declaration and Constitution, religious liberty, the flag"],
          ["Faithful Friar or Expositor of the Faith", "Prayers and the final lesson on the Cross, Our Lady and the rosary"],
          ["Cantor", "Leads the hymns from the song book"],
          ["Color Corps", "Honor Guard and Color Guard who present and retire the colors"],
          ["Vice Supreme Master / Supreme Master", "Senior Fourth Degree leaders, when present"]] } },
        { h: "Your assembly’s officers", t: { cols: ["Office", "Role"], rows: [
          ["Faithful Navigator", "Presides over the assembly"],
          ["Faithful Friar", "The priest who is the assembly’s chaplain"],
          ["Faithful Captain", "Officer who, with the Navigator, inspects ballots"],
          ["Faithful Admiral", "A past Navigator; chairs the Admission Committee"],
          ["Faithful Comptroller", "Receives Form 4s and fees; countersigns cards"],
          ["Faithful Scribe, Purser, Pilot", "Records, money and other assembly duties"],
          ["Inner and Outer Sentinels, Trustees", "Elected officers listed in Section 23 of the Laws"]] } },
        { h: "Songs in the song book", b: [
          "America the Beautiful, verses 1 and 2 near the start, verses 3 and 4 near the end.",
          "Faith of Our Fathers, first verse.",
          "The Star-Spangled Banner.",
          "O God, Beyond All Praising, the recessional hymn.",
          "Also printed: the prayer for the canonization of Blessed Michael McGivney and the Pledge of the Fourth Degree."] },
        { h: "Prayers to know", prayers: true, p: ["None of these must be memorized; it helps to know them."] }
      ],
      practiceTitle: "Mock walkthrough",
      practiceIntro: "Open the walkthrough and do each action physically: hand on heart, stand, raise your right hand, kneel.",
      practice: [
        "Run every stage of the walkthrough.",
        "At the oath stage, stand, turn to face an imaginary family, raise your right hand and repeat the paraphrase in Day 4 aloud.",
        "At the knighting stage, kneel on one knee and rise.",
        "Write down your weakest topic."],
      mock: true,
      notes: [{ id: "weak", label: "My weakest topic this cycle", ph: "Next cycle I will review…" }],
      checklist: ["Read the tables", "Completed the mock walkthrough start to finish", "Practiced kneeling and rising", "Wrote my weakest topic", "Quiz finished"]
    },
    {
      n: 7, title: "Exemplification day", minutes: "20 min, then the ceremony",
      goal: "Arrive dressed and calm, follow the ceremony, and know what comes after.",
      takeaways: [
        "Wear the Fourth Degree uniform if you have it, or a dark suit with a conservative tie. No tuxedo. Follow any stricter rule your assembly sets.",
        "In the candidates’ room you get your pin and review the oath. In the chamber, follow the Marshal.",
        "Afterwards: ideally Mass, then a reception and banquet. Then join your assembly’s life."],
      reading: [
        { h: "What to wear", p: [
          "The script’s uniform guidelines: the preferred attire for candidates is the current Fourth Degree uniform. An appropriate alternative is a dark suit with a conservative tie, or a dress uniform for military members, law enforcement or firefighters, without a firearm. Candidates may no longer wear a tuxedo.",
          "Guests are expected in business dress. Your district or assembly may publish a more detailed dress code; follow it."] },
        { h: "Before you go", b: [
          "Confirm the time, address, where candidates gather, and whether Mass and a banquet follow. Fill these in on the Day-of tab.",
          "Bring anything your assembly asked for, such as a banquet reservation, and your phone on silent.",
          "Invite your family and friends: the script asks candidates to do so. Ask whether they may join you at the knighting.",
          "If you want confession before Mass, plan for it; the script allows time for it."] },
        { h: "In the candidates’ room", p: [
          "Candidates gather in a room near the chamber for instructions. The District Master gives a short history of the degree, explains the emblem, and you receive the Fourth Degree lapel pin, positioned on your lapel. He then reads the oath to you and asks if you have questions, and reviews the schedule. If families will join the knighting, the Marshal lines them up here in your order."] },
        { h: "In the chamber", b: [
          "Follow the District Marshal in and remain standing at your seat until all candidates are in.",
          "Candidates sit nearest the altar on both sides of the center aisle, with families right behind.",
          "Hand over heart for the colors; recite the Pledge of Allegiance; stand for prayers and hymns.",
          "For the oath, stand, turn to face your family and friends, raise your right hand and repeat after the Master.",
          "If you miss a cue, watch the Marshal and the men beside you."] },
        { h: "The knighting", p: [
          "The Marshal leads candidates down the side aisles to the back and up the center aisle to a knighting station. Kneel if you are able. As the officer dubs you a Fourth Degree Knight, the sword touches your right shoulder, and he bids you arise as Sir Knight by your first name. Bishops and priests are knighted standing. You return to your seat by the side aisles."] },
        { h: "Right after", b: [
          "Brief congratulations from the ranking officer, applause, and recognition of the degree team.",
          "A final blessing, retiring of the colors (hand over heart) and the recessional hymn.",
          "Ideally Mass, then a reception and banquet in honor of the new Sir Knights."] },
        { h: "In the weeks after", b: [
          "Get your assembly membership card from the Faithful Comptroller and keep your council dues current.",
          "Attend your next assembly meeting.",
          "Ask about the uniform and the Color Corps if you would like to serve in honor guards.",
          "Pray the Luminous Mysteries often, as the ceremony asks."] }
      ],
      practiceTitle: "Day-of rehearsal",
      practiceIntro: "On practice cycles treat today as a dress rehearsal. On your Exemplification day, do these for real.",
      practice: [
        "Open the Day-of tab and fill in the time, place, assembly contact and anything else asked.",
        "Read the card aloud once, start to finish.",
        "Lay out your uniform or dark suit, white shirt and conservative tie.",
        "Write a short intention and say a quiet prayer."],
      notes: [{ id: "intention", label: "My intention for the day", ph: "A private note to myself" }],
      checklist: ["Read the day readings", "Filled in the Day-of card", "Laid out clothes", "Phone silenced and ride confirmed", "Said a prayer and chose my intention", "Quiz finished"]
    }
  ];

  const PRAYERS = [
    ["Sign of the Cross", "In the name of the Father, and of the Son, and of the Holy Spirit. Amen."],
    ["Pledge of Allegiance", "I pledge allegiance to the Flag of the United States of America, and to the Republic for which it stands, one Nation under God, indivisible, with liberty and justice for all."],
    ["Prayer for the canonization of Blessed Michael McGivney", "God, our Father, protector of the poor and defender of the widow and orphan, you called your priest, Blessed Michael McGivney, to be an apostle of Christian family life and to lead the young to the generous service of their neighbor. Through the example of his life and virtue may we follow your Son, Jesus Christ, more closely, fulfilling his commandment of charity and building up his Body which is the Church. Let the inspiration of your servant prompt us to greater confidence in your love so that we may continue his work of caring for the needy and the outcast. We humbly ask that you glorify Blessed Michael McGivney on earth according to the design of your holy will. Through his intercession, grant the favor I now present (here make your request). Through Christ our Lord. Amen."],
    ["Hail, Holy Queen (Salve Regina)", "Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen."],
    ["The Luminous Mysteries", "The Baptism of the Lord · The Wedding at Cana · The Proclamation of the Kingdom · The Transfiguration · The Institution of the Eucharist."],
    ["Our Father", "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."],
    ["Hail Mary", "Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."],
    ["Glory Be", "Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen."]
  ];

  const MOCK = [
    { t: "Gather in the candidates’ room", h: "Candidates meet in a room near the chamber for instructions. If families will join the knighting, the Marshal lines them up here.", y: "Arrive on time, phone silent. Introduce yourself to the men around you.", pose: "walk" },
    { t: "History and your pin", h: "The District Master gives a short history of the degree and explains the emblem: cross, dove and globe.", y: "Listen. Receive the Fourth Degree lapel pin and let it be placed on your lapel.", pose: "pin" },
    { t: "Review the oath and schedule", h: "The Master reads the oath to you and asks whether you have questions, then goes over the day’s schedule.", y: "Listen closely. Ask any question now.", pose: "sit" },
    { t: "Procession", h: "Honor Guard, degree team and dignitaries enter first. Then the District Marshal leads the candidates in to march music.", y: "Follow the man ahead. Stand at your seat until all candidates are in.", pose: "walk" },
    { t: "The colors and the Pledge", h: "The Color Corps presents the colors with swords. Sir Knights and candidates put a hand over the heart.", y: "Hand over heart. Recite the Pledge of Allegiance with everyone.", pose: "heart" },
    { t: "Opening prayer and hymn", h: "The Faithful Friar or Expositor of the Faith prays, including the prayer for Blessed McGivney’s canonization. The Cantor leads America the Beautiful, verses 1 and 2.", y: "Stand. Pray along and sing from the song book. Sit when invited.", pose: "sing" },
    { t: "Patriotism and the Constitution", h: "The Master speaks on Catholic patriotism; the Expositor of the Constitution holds up the Declaration and Constitution. Faith of Our Fathers, verse 1.", y: "Sit and listen. Stand to sing when the Cantor motions.", pose: "sit" },
    { t: "Catholic heritage and heroes", h: "Columbus, Maryland and Dongan, the Carrolls, Joyce Kilmer and the chaplains. Taps is played.", y: "Listen. Stand in silence through Taps.", pose: "stand" },
    { t: "Charity, the flag and the anthem", h: "Catholic charity and women religious; E pluribus unum and the flag. The national anthem. The Historian explains the title “Sir Knight.”", y: "Stand for the anthem, then sit.", pose: "sing" },
    { t: "The oath", h: "The Master invites candidates and Sir Knights only to stand. Candidates turn to face family and friends.", y: "Stand, turn, raise your right hand and repeat the oath after the Master, phrase by phrase. Then sit.", pose: "hand" },
    { t: "Cross, Our Lady and the rosary", h: "The final lesson: the Cross of the New Evangelization, Our Lady of Guadalupe with the Salve Regina, and the Luminous Mysteries.", y: "Sit and listen. Make your own quiet prayer.", pose: "sit" },
    { t: "Exemplified", h: "The Master declares that patriotism has been exemplified. All sing America the Beautiful, verses 3 and 4. He hands the candidates to the Marshal for knighting.", y: "Stand and sing. Sit when invited.", pose: "sing" },
    { t: "The knighting", h: "Led by the side aisle to the back, then up the center aisle to a knighting station. Family may join you if the District Master allows.", y: "Kneel if you are able. Sword touches your right shoulder. Rise as Sir Knight. Return by the side aisle.", pose: "kneel" },
    { t: "Closing", h: "Brief congratulations, applause, the team is recognized, a final blessing, the colors are retired, and the recessional hymn.", y: "Hand over heart for the colors. Sing O God, Beyond All Praising. Then Mass and the banquet if scheduled.", pose: "heart" }
  ];

  const GLOSSARY = [
    ["Admission Committee", "Seven assembly members, chaired by the Faithful Admiral, who examine an applicant’s qualifications before the assembly votes."],
    ["Antechamber", "The script’s word for the room where candidates gather before the ceremony."],
    ["Assembly", "The local unit of the Fourth Degree, drawing members from several councils. Led by a Faithful Navigator."],
    ["Baldric (service)", "The ceremonial sash worn with the uniform and sword by the degree team and Color Corps."],
    ["Baldric (social)", "A sash formerly given to candidates for wear with a tuxedo. The revised script says candidates no longer receive one."],
    ["Cantor", "Leads the hymns during the ceremony."],
    ["Color Corps", "The Honor Guard, Color Guard and flag bearers. Only the official Fourth Degree uniform is worn in it."],
    ["Cross of Isabel", "The variation of the Crusader’s Cross on which the emblem’s dove and globe are mounted."],
    ["Cross of the New Evangelization", "The cross carried by St. John Paul II in 1992; a replica is processed and held up in the ceremony."],
    ["District Marshal", "Leads the candidates, commands the Color Corps and directs the knighting."],
    ["District Master", "Leads a Fourth Degree district and organizes and presides over its exemplifications."],
    ["E pluribus unum", "“Out of many, one,” on the Great Seal; its 13 letters recall the 13 original states."],
    ["Exemplification of Patriotism", "The ceremony by which a Third Degree Knight becomes a Fourth Degree Sir Knight."],
    ["Expositor of the Constitution", "Degree-team member who teaches on the Declaration, the Constitution, religious liberty and the flag."],
    ["Expositor of the Faith", "Degree-team member who leads the prayers and final lesson when no Faithful Friar is present."],
    ["Faithful Admiral", "A past Faithful Navigator; chairs the Admission Committee."],
    ["Faithful Comptroller", "Receives Form 4 applications and fees, checks Third Degree standing, countersigns membership cards."],
    ["Faithful Friar", "The priest who serves as the assembly’s chaplain."],
    ["Faithful Navigator", "Presides over the assembly."],
    ["Form 4", "The official application for the Fourth Degree, also used to transfer assemblies."],
    ["Fourth Degree emblem", "Cross, dove and globe: a triad pointing to the Holy Trinity. Worn as the lapel pin you receive."],
    ["Historian", "Degree-team member who presents the history lessons."],
    ["In hoc signo vinces", "“In this sign you will conquer,” from Constantine’s vision before the Battle of the Milvian Bridge."],
    ["Knighting station", "Where a senior officer dubs each new Sir Knight with a sword."],
    ["Luminous Mysteries", "Rosary mysteries of Christ’s public life. New Sir Knights are asked to pray them often."],
    ["Our Lady of Guadalupe", "Patroness of the Order; her image faces the candidates."],
    ["Patriotic Degree", "Another name for the Fourth Degree."],
    ["Sir Knight", "The title of a Fourth Degree member."],
    ["Song book", "The booklet with the hymns, the McGivney prayer and the Pledge of the Fourth Degree."],
    ["Supreme Master", "Head of the Fourth Degree, with Vice Supreme Masters over provinces and District Masters over districts."]
  ];

  const ASK = [
    { h: "Date, time and place", q: [
      "What is the date, and what time should candidates arrive?",
      "What is the address, which entrance, and where is parking?",
      "Where do candidates gather beforehand?",
      "Is it in a church or a hall, and about how long does it run?",
      "Is there a Mass afterwards, and a reception or banquet? Is there a separate cost or reservation?",
      "May my family and friends attend, and may they join me at the knighting?",
      "Is there a local dress code beyond the Order’s guideline?"] },
    { h: "Application and fee", q: [
      "Has my Form 4 been received and has my standing been checked?",
      "Does the Admission Committee want to meet me, and when?",
      "Has the assembly voted on my application?",
      "What is this year’s fee, and what does it include (pin, banquet ticket, anything else)?",
      "Whom do I pay, and how?"] },
    { h: "After the ceremony", q: [
      "When and where does the assembly meet?",
      "When will I get my assembly membership card?",
      "Should I buy the Fourth Degree uniform, and how do I order it?",
      "How can I join the Color Corps or honor guards?",
      "Which assembly programs need help?"] }
  ];

  const SOURCES = [
    ["Video: “Patriotism is a Virtue” (Knights of Columbus Supreme Council, 1 min)", "youtube.com · official channel", "https://www.youtube.com/watch?v=_H93ByldOHU"],
    ["Revised Exemplification of Patriotism, U.S. Master Guidebook #1354 (script)", "files.kofc.org", "https://files.kofc.org/download/assets/Exemplification+Of+Patriotism/dfa878e4adf711f089f9b64d383b474a"],
    ["Song Book: Exemplification of Patriotism", "files.kofc.org", "https://files.kofc.org/download/assets/Song+Book+Exemplification+Of+Patriotism/f72328e2adf811f0b09bae9402760766"],
    ["Laws and Rules Governing the Fourth Degree (amended through 2017)", "files.kofc.org", "https://files.kofc.org/download/assets/Laws+And+Rules+Governing+The+Fourth+Degree/9bfd6a90adf811f0a4d542598250f84a"],
    ["Officer & leader resources: Patriotic Degree and Exemplification of Patriotism", "kofc.org", "https://www.kofc.org/resources/officer-resources/administration/officer-leader-resources/"],
    ["Schedule of upcoming Exemplifications of Patriotism", "kofc.org", "https://www.kofc.org/resources/officer-resources/administration/resources/schedule-of-upcoming-exemplifications/"],
    ["Find a council or assembly", "kofc.org", "https://www.kofc.org/get-involved/find-a-council/"],
    ["Who are the Fourth Degree Knights?", "kofc.org", "https://www.kofc.org/resources/news/latest-news/who-are-the-4th-degree-knights/"],
    ["Recruiting best practices for assemblies (Form 4 and liaisons)", "kofc.org", "https://www.kofc.org/resources/officer-resources/administration/resources/fourth-degree/"],
    ["A Celebration of Catholic Patriotism (Columbia, April 2025: the revised ceremony’s premiere)", "columbiamagazine.org", "https://www.columbiamagazine.org/community/patriotism/2025/04/a-celebration-of-catholic-patriotism/"],
    ["125 Years of Patriotic Service (Columbia, April 2025)", "columbiamagazine.org", "https://www.columbiamagazine.org/knights/k-of-c-history/2025/04/125-years-of-patriotic-service/"]
  ];

  const NIGHT_FIELDS = [
    { id: "n_time", label: "Arrive by / ceremony starts", ph: "e.g. arrive 9:45, start 10:30" },
    { id: "n_place", label: "Church or hall, address, parking", ph: "Name, address, entrance, parking" },
    { id: "n_contact", label: "Assembly contact and phone", ph: "Faithful Navigator or council Fourth Degree rep" },
    { id: "n_other", label: "Mass, banquet and anything else asked", ph: "Reservation, guests, times…" }
  ];

  const CARD = [
    ["Wear", "Fourth Degree uniform, or a dark suit with a conservative tie (dress uniform for military, police, fire, no firearm). No tuxedo."],
    ["Bring", "Phone on silent, anything your assembly asked for, your family and friends"],
    ["First", "Candidates’ room: receive your lapel pin, review the oath and schedule"],
    ["Sit", "Candidate seats nearest the altar; family right behind you"],
    ["Heart", "Hand over heart when the colors are presented and retired"],
    ["Stand", "For prayers, hymns, Taps, the anthem and the oath"],
    ["Say", "The Pledge of Allegiance; the oath, phrase by phrase after the Master; sing from the song book"],
    ["Oath", "Stand, turn to face your family, raise your right hand"],
    ["Kneel", "At the knighting, if able: sword on the right shoulder, then rise as Sir Knight"],
    ["After", "Ideally Mass, then reception and banquet. Thank the team."]
  ];

  const PROMISES = [
    "Support the Constitution of the United States",
    "Learn your duties as a citizen and do them for your country’s good, whatever the personal cost",
    "Do all you can to keep the ballot honest and promote respect for law and order",
    "Practice your faith consistently, and in public life bring nothing but credit to the Church, for God’s greater glory"
  ];

  // Suggested pace relative to the Exemplification date (offset in days before it).
  const PACE = [
    [-6, "Day 1 · The big picture", "Set your date, read slowly, write your why"],
    [-5, "Day 2 · Eligibility and fee", "Check your Form 4 and ask what the fee covers"],
    [-4, "Day 3 · History", "Tell the story in 60 seconds"],
    [-3, "Day 4 · Patriotism and the oath", "Put each pledge into a habit"],
    [-2, "Day 5 · Faith, heroes and symbols", "Pray a Luminous decade"],
    [-1, "Day 6 · Mock walkthrough", "Run it physically; read the Day-of card aloud; lay out clothes"],
    [0, "Exemplification", "Day 7 for real"]
  ];

  window.KOC = { BANKS, DAYS, PRAYERS, MOCK, GLOSSARY, ASK, SOURCES, NIGHT_FIELDS, CARD, PROMISES, PACE };
})();

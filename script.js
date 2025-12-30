// Bank 2025 – Questions Q1–Q100
// لكل سؤال: text, options, correct (index)

const questions = [
  {
    id: 1,
    text: "Q1: The ................ carries blood from the heart to the brain.",
    options: ["A. arteries", "B. vessels", "C. blood", "D. bones"],
    correct: 0
  },
  {
    id: 2,
    text: "Q2: The tallest building where I live has 75……. ",
    options: ["A. storages", "B. stogeys", "C. stores", "D. storeys"],
    correct: 3
  },
  {
    id: 3,
    text: "Q3: We were unable to reach an agreement because of the ................. between the two groups.",
    options: ["A. contact", "B. concern", "C. connection", "D. conflict"],
    correct: 3
  },
  {
    id: 4,
    text: "Q4: She passed the exam ........ she didn't study much.",
    options: ["A) but", "B) despite", "C) although", "D) however"],
    correct: 0
  },
  {
    id: 5,
    text: "Q5: The people ........ moved in next door seem very friendly.",
    options: ["A. who", "B. whom", "C. which", "D. where"],
    correct: 0
  },
  {
    id: 6,
    text: "Q6: The whole system has been .......... 50 times, we can no longer ask anyone for help.",
    options: ["A. computerize", "B. automatic", "C. automated", "D. digital"],
    correct: 2
  },
  {
    id: 7,
    text: "Q7: You can't always play it safe. Sometimes you need to .............. a risk.",
    options: ["A. make", "B. put", "C. have", "D. take"],
    correct: 3
  },
  {
    id: 8,
    text: "Q8: The students revised for their math exams......................... , they wrote their history essay yesterday morning.",
    options: ["A) However", "B) Besides", "C) Although", "D) Yet"],
    correct: 1
  },
  {
    id: 9,
    text: "Q9: You should complain to the people ........ supplied it.",
    options: ["A. who", "B. which", "C. where", "D. when"],
    correct: 0
  },
  {
    id: 10,
    text: "Q10: I found a very useful article.......... the Internet.",
    options: ["A. form", "B. in", "C. on", "D. at"],
    correct: 2
  },
  {
    id: 11,
    text: "Q11: She is very ..................... All she cares about is clothes and expensive cars.",
    options: ["A. materialistic", "B. pessimistic", "C. realistic", "D. optimistic"],
    correct: 0
  },
  {
    id: 12,
    text: "Q12: The interview with the candidate was a failure…………….. the interviewer interrupted him all the time.",
    options: ["A) because", "B) as a result", "C) despite", "D) be"],
    correct: 0
  },
  {
    id: 13,
    text: "Q13: They arrested the man ........ was over the alcohol limit.",
    options: ["A. which", "B. when", "C. whom", "D. that"],
    correct: 3
  },
  {
    id: 14,
    text: "Q14: Many big cities are ........ , with inhabitants from all over the world.",
    options: ["A. multicultural", "B. cultural", "C. multicultural", "D. culture"],
    correct: 0
  },
  {
    id: 15,
    text: "Q15: Make sure that you eat a ........... of foods. It is important to eat from all five food groups.",
    options: ["A. variety", "B. factors", "C. nutrients", "D. maintain"],
    correct: 0
  },
  {
    id: 16,
    text: "Q16: The bomb exploded. ..............., nobody was killed.",
    options: ["A) However", "B) Since", "C) So", "D) In spite of"],
    correct: 2
  },
  {
    id: 17,
    text: "Q17: The men, ......... were in a hurry, didn’t finish the job properly.",
    options: ["A. which", "B. where", "C. when", "D. who"],
    correct: 3
  },
  {
    id: 18,
    text: "Q18: The graph shows the figures ...... 2003 and 2005.",
    options: ["A. of", "B. for", "C. to", "D. about"],
    correct: 1
  },
  {
    id: 19,
    text: "Q19: Try to ......... a healthy weight. Being too thin can cause as many health problems as being overweight.",
    options: ["A. lose", "B. maintain", "C. strength", "D. force"],
    correct: 1
  },
  {
    id: 20,
    text: "Q20: Susan was with Adam last night --------- they didn’t turn back together.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 2
  },
  {
    id: 21,
    text: "Q21: The café , .......... lost its license, has been turned into a shop.",
    options: ["A. that", "B. whose", "C. where", "D. who"],
    correct: 1
  },
  {
    id: 22,
    text: "Q22: The chart shows the ......... of visitors and their country of origin.",
    options: ["A. %", "B. total", "C. per cent", "D. percentage"],
    correct: 3
  },
  {
    id: 23,
    text: "Q23: Before you eat, you need to check the ................. on food labels.",
    options: ["A. overeating", "B. servings", "C. ingredients", "D. factors"],
    correct: 2
  },
  {
    id: 24,
    text: "Q24: Sam will do his homework -------- he won’t go out.",
    options: ["A) or", "B) but", "C) and", "D) because"],
    correct: 0
  },
  {
    id: 25,
    text: "Q25: Two guys, ......... car had broken down, asked me for a lift.",
    options: ["A. which", "B. whom", "C. whose", "D. who"],
    correct: 2
  },
  {
    id: 26,
    text: "Q26: I think we all need to do more to help ....",
    options: ["A. elderly", "B. old person", "C. the elderly", "D. old"],
    correct: 2
  },
  {
    id: 27,
    text: "Q27: Skipping meals can lead to ................. as you will be much hungrier later.",
    options: ["A. factors", "B. overeating", "C. ingredients", "D. infected"],
    correct: 1
  },
  {
    id: 28,
    text: "Q28: My grandmother set the table --------- called us for dinner.",
    options: ["A) or", "B) because", "C) and", "D) but"],
    correct: 2
  },
  {
    id: 29,
    text: "Q29: I'd love to meet the idiot ....... made these rules.",
    options: ["A. that", "B. which", "C. where", "D. whose"],
    correct: 0
  },
  {
    id: 30,
    text: "Q30: Our. ...... population will cause many problems in the future.",
    options: ["A. aging", "B. elderly", "C. age", "D. old"],
    correct: 0
  },
  {
    id: 31,
    text: "Q31: The correct weight for you depends on many different ................. including your age, height and sex.",
    options: ["A. ingredients", "B. servings", "C. factors", "D. nutrients"],
    correct: 2
  },
  {
    id: 32,
    text: "Q32: Andrew won the race -------- he trained a lot.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 3
  },
  {
    id: 33,
    text: "Q33: Did you get everything......... you wanted?",
    options: ["A. where", "B. that", "C. whose", "D. who"],
    correct: 1
  },
  {
    id: 34,
    text: "Q34: We really need to find a way to ......... this issue.",
    options: ["A. prevent", "B. solve", "C. preserve", "D. resolve"],
    correct: 1
  },
  {
    id: 35,
    text: "Q35: If you have a food .............., make sure you avoid any of the ingredients that can trigger an attack.",
    options: ["A. allergic", "B. appetite", "C. allergy", "D. infection"],
    correct: 2
  },
  {
    id: 36,
    text: "Q36: The bad weather and a lack of food simply ......... our problems.",
    options: ["A. enhanced", "B. salvaged", "C. compounded", "D. transformed"],
    correct: 2
  },
  {
    id: 37,
    text: "Q37: The synonym of very important is ……….",
    options: ["A. easy", "B. vital", "C. not necessary", "D. hard"],
    correct: 1
  },
  {
    id: 38,
    text: "Q38: I don’t want to drink that coffee -------- I don’t like coffee.",
    options: ["A) or", "B) and", "C) but", "D) because"],
    correct: 3
  },
  {
    id: 39,
    text: "Q39: She failed the exam,........ came as a great surprise to us all.",
    options: ["A. Who", "B. which", "C. when", "D. where"],
    correct: 1
  },
  {
    id: 40,
    text: "Q40: Given the rapid growth of our population, there is a ............ need to improve our infrastructure.",
    options: ["A. catastrophic", "B. booming", "C. huge", "D. pressing"],
    correct: 3
  },
  {
    id: 41,
    text: "Q41: neither small nor large means………….",
    options: ["A. dietitian", "B. reduce", "C. moderate", "D. huge"],
    correct: 2
  },
  {
    id: 42,
    text: "Q42: I studied a lot for the exam --------- I failed.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 2
  },
  {
    id: 43,
    text: "Q43: The film, ....... lasted for three hours, was boring.",
    options: ["A. that", "B. when", "C. where", "D. which"],
    correct: 0
  },
  {
    id: 44,
    text: "Q44: It is a very…… house, you can’t really tell it apart from all the others in the street.",
    options: ["A. innovative", "B. state-of-the-art", "C. traditional", "D. ornate"],
    correct: 2
  },
  {
    id: 45,
    text: "Q45: There is a very clear relationship .............. education and academic success.",
    options: ["A. between", "B. for", "C. about", "D. in"],
    correct: 0
  },
  {
    id: 46,
    text: "Q46: I wanted to go to the party, ………..I had to work late.",
    options: ["A) although", "B) but", "C) despite", "D) however"],
    correct: 1
  },
  {
    id: 47,
    text: "Q47: The man ....... answered the phone was rather rude.",
    options: ["A. whom", "B. which", "C. where", "D. that"],
    correct: 3
  },
  {
    id: 48,
    text: "Q48: If people were more ........ of each other then there would be less fighting.",
    options: ["A. tolerate", "B. exclusive", "C. excluding", "D. tolerant"],
    correct: 3
  },
  {
    id: 49,
    text: "Q49: The flowchart shows how banana chips…………",
    options: ["A. makes", "B. is made", "C. are made", "D. made"],
    correct: 2
  },
  {
    id: 50,
    text: "Q50: He solved all questions quickly --------- made mistakes.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 2
  },
  {
    id: 51,
    text: "Q51: The flats,......... will house over two hundred families, were completed last month.",
    options: ["A. when", "B. where", "C. whose", "D. which"],
    correct: 3
  },
  {
    id: 52,
    text: "Q52: We all need to ....... responsibility for improving our local community.",
    options: ["A. give", "B. make", "C. take", "D. have"],
    correct: 2
  },
  {
    id: 53,
    text: "Q53: This problem ................. by your brother yesterday.",
    options: ["A. was solved", "B. is solved", "C. solves", "D. will be solved"],
    correct: 0
  },
  {
    id: 54,
    text: "Q54: ............... Pete had promised to phone us, he forgot.",
    options: ["A. If", "B. Although", "C. Moreover", "D. And"],
    correct: 1
  },
  {
    id: 55,
    text: "Q55: The boxer ....... career was ruined by health problems was on TV last night.",
    options: ["A. whose", "B. that", "C. whom", "D. who"],
    correct: 0
  },
  {
    id: 56,
    text: "Q56: After a few hours of discussion we finally reached a …………",
    options: ["A. promise", "B. talk", "C. solution", "D. situation"],
    correct: 2
  },
  {
    id: 57,
    text: "Q57: This clock ................ in 1750.",
    options: ["A. will be made", "B. is making", "C. was made", "D. is made"],
    correct: 2
  },
  {
    id: 58,
    text: "Q58: You won’t be promoted ................ you work harder.",
    options: ["A) because", "B) if", "C) however", "D) unless"],
    correct: 3
  },
  {
    id: 59,
    text: "Q59: The day ......... we met was the happiest of my life.",
    options: ["A. which", "B. who", "C. when", "D. whose"],
    correct: 2
  },
  {
    id: 60,
    text: "Q60: Many jobs are at ……… if the current financial climate continues.",
    options: ["A. danger", "B. threat", "C. dangerous", "D. risk"],
    correct: 3
  },
  {
    id: 61,
    text: "Q61: The most expensive smartphones ............. both in rich countries and in developing countries.",
    options: ["A. will sell", "B. sell", "C. is sold", "D. are sold"],
    correct: 3
  },
  {
    id: 62,
    text: "Q62: ................................... I arrived at the station, they attacked me.",
    options: ["A) As soon as", "B) Whenever", "C) Until", "D) While"],
    correct: 0
  },
  {
    id: 63,
    text: "Q63: You'll have to speak to the person .............. is in charge.",
    options: ["A. that", "B. which", "C. Where", "D. when"],
    correct: 0
  },
  {
    id: 64,
    text: "Q64: A cycle is usually ........ at some time in the future.",
    options: ["A. repeats", "B. repeating", "C. repeated", "D. repeat"],
    correct: 2
  },
  {
    id: 65,
    text: "Q65: Because of the general pardon most of the prisoners.............. by the end of this year.",
    options: ["A. were released", "B. have been released", "C. are being released", "D. will have been released"],
    correct: 3
  },
  {
    id: 66,
    text: "Q66: I will be waiting for you .................................... you come.",
    options: ["A. until", "B. and", "C. so", "D. but"],
    correct: 0
  },
  {
    id: 67,
    text: "Q67: He's the guy ....... brother was sacked for stealing.",
    options: ["A. who", "B. that", "C. whose", "D. whom"],
    correct: 2
  },
  {
    id: 68,
    text: "Q68: We can look back and understand ....... predictions.",
    options: ["A. last", "B. past", "C. future", "D. present"],
    correct: 1
  },
  {
    id: 69,
    text: "Q69: The students……….. to stand up while the national anthem ………. and the flag………...",
    options: [
      "A. teach / singing / raised",
      "B. are taught / is being sung / is being raised",
      "C. were taught / sang / raise",
      "D. taught / sang / is being raised"
    ],
    correct: 1
  },
  {
    id: 70,
    text: "Q70: ....................... the storm, most domestic flights were delayed.",
    options: ["A. However", "B. Despite of", "C. Although", "D. Due to"],
    correct: 3
  },
  {
    id: 71,
    text: "Q71: Is there a shop nearby ....... sells stamps?",
    options: ["A. whose", "B. Where", "C. who", "D. which"],
    correct: 3
  },
  {
    id: 72,
    text: "Q72: To make .......... predictions we need to take into account the effect people have on their environment.",
    options: ["A. accurate", "B. false", "C. negative", "D. clear"],
    correct: 0
  },
  {
    id: 73,
    text: "Q73: Nothing ............... because it was very foggy and raining heavily.",
    options: ["A. is seen", "B. wasn't seen", "C. didn't see", "D. could be seen"],
    correct: 3
  },
  {
    id: 74,
    text: "Q74: She was well-prepared for the interview, but unfortunately, she  an opportunity to show her leadership skills.",
    options: ["A. set", "B. play", "C. missed", "D. put"],
    correct: 2
  },
  {
    id: 75,
    text: "Q75: I think our environment is at .................. from many different things.",
    options: ["A. danger", "B. circumstances", "C. risk", "D. threat"],
    correct: 2
  },
  {
    id: 76,
    text: "Q76: The questions ........ because they ........ so difficult.",
    options: [
      "A. have been complained about / have been found",
      "B. were complained about / were found",
      "C. had been complained about / had been found",
      "D. had complained about / had found"
    ],
    correct: 2
  },
  {
    id: 77,
    text: "Q77: She couldn’t decide between two job offers, so she had to  ..........",
    options: ["A. read a book", "B. make a decision", "C. take a nap", "D. cook dinner"],
    correct: 1
  },
  {
    id: 78,
    text: "Q78: We have allowed too much ............. to enter our ecosystem.",
    options: ["A. Population", "B. Pollute", "C. Pollution", "D. Polluted"],
    correct: 2
  },
  {
    id: 79,
    text: "Q79: ....... in population.",
    options: ["A. Situation", "B. Decline", "C. Solution", "D. Dangerous"],
    correct: 1
  },
  {
    id: 80,
    text: "Q80: The bookshop ................... send the orders soon.",
    options: ["A. is to suppose", "B. is supposed to", "C. supposed to", "D. was supposed to"],
    correct: 1
  },
  {
    id: 81,
    text: "Q81: During the drama class, Helen was assigned to  a role in the upcoming play.",
    options: ["A) play", "B. miss", "C. meet", "D. achieve"],
    correct: 0
  },
  {
    id: 82,
    text: "Q82: I think soil …………. and water contamination are two of the most urgent problems.",
    options: ["A. eroded", "B. erosion", "C. erode", "D. deforested"],
    correct: 1
  },
  {
    id: 83,
    text: "Q83: The percentage of elderly people will .......... in some countries.",
    options: ["A. dwells", "B. dwindle", "C. dwelling", "D. dwell"],
    correct: 1
  },
  {
    id: 84,
    text: "Q84: Persons under the age of 20 ………….. to take driving license when we were young but now they ……………. to.",
    options: [
      "A. are not allowed / were",
      "B. were going / are not going",
      "C. were not allowed / are allowed",
      "D. are going / were going"
    ],
    correct: 2
  },
  {
    id: 85,
    text: "Q85: Many people are unhappy with their jobs and want to  a change.",
    options: ["A. learn", "B. take", "C. buy", "D. make"],
    correct: 3
  },
  {
    id: 86,
    text: "Q86: Clearly our current lifestyle is not………..",
    options: ["A. Sustained", "B. Sustainable", "C. Eroded", "D. Contaminated"],
    correct: 1
  },
  {
    id: 87,
    text: "Q87: I wish someone would invent a. ........ for opening milk cartons.",
    options: ["A. pulley", "B. trigger", "C. device", "D. devise"],
    correct: 2
  },
  {
    id: 88,
    text: "Q88: I have a very close relationship .............. my mother.",
    options: ["A. for", "B. to", "C. with", "D. in"],
    correct: 2
  },
  {
    id: 89,
    text: "Q89:  ........ the bad weather, we still had a great time on our vacation.",
    options: ["A. Due to", "B. But", "C. As well as", "D. Although"],
    correct: 0
  },
  {
    id: 90,
    text: "Q90: Where are the people .......... ordered the taxi?",
    options: ["A. which", "B. where", "C. that", "D. whose"],
    correct: 2
  },
  {
    id: 91,
    text: "Q91: Population figures can be ......... quite accurately.",
    options: ["A. promise", "B. figured", "C. proacts", "D. predicted"],
    correct: 3
  },
  {
    id: 92,
    text: "Q92: The news that her lost cat ..................... was a great happiness to her.",
    options: ["A. is found", "B. was found", "C. did find", "D. has been found"],
    correct: 3
  },
  {
    id: 93,
    text: "Q93: Despite facing numerous challenges, Steven remained an  ........ throughout the entire project.",
    options: ["A. Pessimist", "B. Idealist", "C. Realist", "D. Optimist"],
    correct: 3
  },
  {
    id: 94,
    text: "Q94: We can make sure we don’t throw ................ items into our normal waste.",
    options: ["A. Recycling", "B. Polluted", "C. Recycle", "D. Recycled"],
    correct: 3
  },
  {
    id: 95,
    text: "Q95: Past predictions have ........ people to firmly believe in current predictions.",
    options: ["A. cased", "B. assumed", "C. caused", "D. accused"],
    correct: 2
  },
  {
    id: 96,
    text: "Q96: The man that ……………... yesterday morning ................. from Europe a week ago.",
    options: [
      "A. had questioned / was brought",
      "B. was questioned / had been brought",
      "C. was being questioned / brought",
      "D. is being questioned / was brought"
    ],
    correct: 1
  },
  {
    id: 97,
    text: "Q97: In order to be a successful lecture, it is essential not to  ........",
    options: ["A. daily routine", "B. put pressure on students", "C. set up goals", "D. meet the students’ needs"],
    correct: 1
  },
  {
    id: 98,
    text: "Q98: It is. ............... to expect everyone to change their buying habits overnight.",
    options: ["A. Realistic", "B. Unrealistic", "C. Irrealistic", "D. disrealistic"],
    correct: 1
  },
  {
    id: 99,
    text: "Q99: Globalisation could harm the regional………",
    options: ["A. nation", "B. urban", "C. culture", "D. ethnic"],
    correct: 2
  },
  {
    id: 100,
    text: "Q100: The question was so complicated and difficult that nobody ...................... it.",
    options: ["A. has answered", "B. could answer", "C. answer", "D. answered"],
    correct: 1
  },
  {
    id: 101,
    text: "Q101: After a long week of work, Jamal enjoys  as a leisure activity to relax and unwind.",
    options: ["A) painting", "B) algebra", "C) email", "D) laundry"],
    correct: 0
  },
  {
    id: 102,
    text: "Q102: It’s. ...................... for rich countries to expect developing countries to reduce carbon emissions immediately.",
    options: ["A. unreasonable", "B. disreasonable", "C. reasonable", "D. irreasonable"],
    correct: 0
  },
  {
    id: 103,
    text: "Q103: Globalisation can help people who live within……areas.",
    options: ["A. local", "B. small", "C. global", "D. huge"],
    correct: 0
  },
  {
    id: 104,
    text: "Q104: The car which …………….. by the thieves .................. yesterday by a 10-year-old child.",
    options: ["A. is stolen / is found", "B. had been stolen / was found", "C. was stolen / had been found", "D. is being stolen / is found"],
    correct: 1
  },
  {
    id: 105,
    text: "Q105: The writer explores various  of social injustice in the American South .",
    options: ["A. aspects", "B. achievement", "C. settings", "D. daily routine"],
    correct: 0
  },
  {
    id: 106,
    text: "Q106: Some scientists believe that we are in danger .............. running out of oil within ten years.",
    options: ["A. of", "B. To", "C. From", "D. Out"],
    correct: 0
  },
  {
    id: 107,
    text: "Q107: ................. , more people eat traditional food than fast food",
    options: ["A. Culturally", "B. symbolic", "C. Globally", "D. Rangely"],
    correct: 2
  },
  {
    id: 108,
    text: "Q108: The colourful wearing ..................... together with the white coloured wearings.",
    options: ["A. should wash", "B. could be washed", "C. should not be washed", "D. should not wash"],
    correct: 2
  },
  {
    id: 109,
    text: "Q109: What is a recreational activity that people often engage in to unwind and have fun?",
    options: ["A. Homework", "B. Office meetings", "C. Doing assignments", "D.  Media"],
    correct: 3
  },
  {
    id: 110,
    text: "Q110: After a few hours of discussion , we finally reached a …………",
    options: ["A. Solution", "B. Promise", "C. Situation", "D. Compromise"],
    correct: 3
  },
  {
    id: 111,
    text: "Q111: People can enjoy products from ....... today.",
    options: ["A. multicolor", "B. multiple", "C. multicultures", "D. multinationals"],
    correct: 1
  },
  {
    id: 112,
    text: "Q112: Every year millions of trees ……….. and .................... in making furniture.",
    options: ["A. is being cut down / use", "B. were cut down/ were used", "C. have been cut down / used", "D. are cut down / used"],
    correct: 3
  },
  {
    id: 113,
    text: "Q113: Life is full of  , but we must learn to navigate through them.",
    options: ["A. ups and downs", "B. A,B or C", "C. highs and lows", "D. peaks and valleys"],
    correct: 1
  },
  {
    id: 114,
    text: "Q114: Kareem is the accountant ........... works in the National Bank",
    options: ["A. whose", "B. where", "C. who", "D. which"],
    correct: 2
  },
  {
    id: 115,
    text: "Q115: Our .................. population will cause many problems in the future.",
    options: ["A. ageing", "B. elderly", "C. old", "D. age"],
    correct: 0
  },
  {
    id: 116,
    text: "Q116: Large overseas companies ........... drink market.",
    options: ["A. diamond", "B. dominate", "C. exist", "D. exit"],
    correct: 1
  },
  {
    id: 117,
    text: "Q117: Can you get somebody ............................ my TV?",
    options: ["A. to repair", "B. repaired", "C. repair", "D. repairing"],
    correct: 0
  },
  {
    id: 118,
    text: "Q118: Any person goes through various ups and downs in his  .",
    options: ["A) Journey", "B) Adventure", "C) Life", "D) Dream"],
    correct: 2
  },
  {
    id: 119,
    text: "Q119: Although it is an old house , it has been very well……………..",
    options: ["A. Demolished", "B. Occupied", "C. Maintained", "D. Condemned"],
    correct: 2
  },
  {
    id: 120,
    text: "Q120: If not for globalisation, companies from different countries would not .......... to do business",
    options: ["A. merge", "B. mend", "C. dominate", "D. fall"],
    correct: 0
  },
  {
    id: 121,
    text: "Q121: So far I ..................... by every employer I have applied to.",
    options: ["A. am rejected", "B. have been rejected", "C. had been rejected", "D. was rejected"],
    correct: 1
  },
  {
    id: 122,
    text: "Q122: The doctor prescribed a  of medicine to treat the infection.",
    options: ["A. balance", "B. goal", "C. dose", "D. choice"],
    correct: 2
  },
  {
    id: 123,
    text: "Q123: The oil spill has caused ................. damage to several marine species.",
    options: ["A. Repairable", "B. Irrepairable", "C. Unrepairable", "D. Disrepairable"],
    correct: 1
  },
  {
    id: 124,
    text: "Q124: People who travel prefer to see ............ and exciting things.",
    options: ["A. symbol", "B. high", "C. exotic", "D. false"],
    correct: 2
  },
  {
    id: 125,
    text: "Q125: I wanted to ................. to the wedding.",
    options: ["A. being invited", "B. had been invited", "C. have invited", "D. be invited"],
    correct: 3
  },
  {
    id: 126,
    text: "Q126: Every morning, Emma follows a strict  to start her day efficiently.",
    options: ["A. alarm clock", "B. daily routine", "C. sleeping", "D. breakfast"],
    correct: 1
  },
  {
    id: 127,
    text: "Q127: The air is polluted by ................. produced by cars and industry.",
    options: ["A. Leftovers", "B. Litter", "C. Emissions", "D. Gases"],
    correct: 2
  },
  {
    id: 128,
    text: "Q128: Experiencing something from another country does not take away your ………. ",
    options: ["A. national", "B. local", "C. identical", "D. identity"],
    correct: 3
  },
  {
    id: 129,
    text: "Q129: Don't touch that cable while it …………..",
    options: ["A. is being repaired", "B. has been repaired", "C. to be repaired", "D. was repaired"],
    correct: 0
  },
  {
    id: 130,
    text: "Q130: To earn money in order to support oneself financially is to .................",
    options: ["A. Make a living", "B. Break the ice", "C. Burn the midnight oil", "D. Hit the books"],
    correct: 0
  },
  {
    id: 131,
    text: "Q131: - We can help protect our planet by not using phosphate-based detergents; this will help to keep … ..............out of our food chain.",
    options: ["A. Polluted", "B. Population", "C. dietitians", "D. Polluting"],
    correct: 1
  },
  {
    id: 132,
    text: "Q132: Although it is an old house, it has been very well ....",
    options: ["A. occupied", "B. demolished", "C. condemned", "D. maintained"],
    correct: 3
  },
  {
    id: 133,
    text: "Q133: I can't eat peanuts because I am  ........... to them.",
    options: ["A. appetite", "B. allergy", "C. infection", "D. allergic"],
    correct: 3
  },
  {
    id: 134,
    text: "Q134: She’s very talented;  she lacks confidence in herself.",
    options: ["A. however", "B. despite", "C. but", "D. although"],
    correct: 0
  },
  {
    id: 135,
    text: "Q135: I've lost the paper ........ I had written her phone number on",
    options: ["A. Who", "B. whose", "C. that", "D. when"],
    correct: 2
  },
  {
    id: 136,
    text: "Q136: A range of .......... can be reflected in food bought overseas",
    options: ["A. cultural divers", "B. globally", "C. culture identity", "D. cultural diversity"],
    correct: 3
  },
  {
    id: 137,
    text: "Q137: When I arrived there, no lecture …………...",
    options: ["A. weren’t given", "B. had been giving", "C. was being given", "D. hadn’t been given"],
    correct: 2
  },
  {
    id: 138,
    text: "Q138: In literature, a  is a writer or artist who seeks to portray life and society as it truly is.",
    options: ["A. protagonist", "B. realist", "C. antagonist", "D. romantic"],
    correct: 1
  },
  {
    id: 139,
    text: "Q139: The government have ...................... to fine anyone who pollutes the river.",
    options: ["A. Endangered", "B. threatened", "C. prevented", "D. risked"],
    correct: 1
  },
  {
    id: 140,
    text: "Q140: No single company has complete …. over the fashion industry.",
    options: ["A. monopoly", "B. manipulate", "C. minimum", "D. mono"],
    correct: 0
  },
  {
    id: 141,
    text: "Q141: The house door ........................ open at night.",
    options: ["A. weren't left", "B. doesn't leave", "C. hasn't left", "D. shouldn't be left"],
    correct: 3
  },
  {
    id: 142,
    text: "Q142: She was hesitant at first, but decided to  and pursue her dream of becoming an actress.",
    options: ["A. take a chance", "B. paint a picture", "C. bake a cake", "D. swim in the ocean"],
    correct: 0
  },
  {
    id: 143,
    text: "Q143: .................... could harm the regional culture",
    options: ["A. Agriculture", "B. Nationalization", "C. Urbanization", "D. Globalisation"],
    correct: 3
  },
  {
    id: 144,
    text: "Q144: My report has ................... on Monday morning.",
    options: ["A. been done", "B. given back", "C. to had been done", "D. to be given back"],
    correct: 3
  },
  {
    id: 145,
    text: "Q145: John’s  shines through in his warm and outgoing nature.",
    options: ["A. determination", "B. intelligence", "C. personality", "D. hobby"],
    correct: 2
  },
  {
    id: 146,
    text: "Q146: Large ......... companies dominate drink market globally.",
    options: ["A. overseas", "B. in seas", "C. sea", "D. multiculture"],
    correct: 0
  },
  {
    id: 147,
    text: "Q147: The box ...................... by someone. I cannot open it.",
    options: ["A. has been locked", "B. is locked", "C. has to be locked", "D. have been locked"],
    correct: 0
  },
  {
    id: 148,
    text: "Q148: Yanny loves  in various school clubs and extracurricular activities.",
    options: ["A. playing", "B. painting", "C. participating", "D. studying"],
    correct: 2
  },
  {
    id: 149,
    text: "Q149: The graph ............ the figures for 2003 and 2005",
    options: ["A. shown", "B. display", "C. plays", "D. shows"],
    correct: 3
  },
  {
    id: 150,
    text: "Q150: The visitors ................... at the station tomorrow by my secretary.",
    options: ["A. have been met", "B. are met", "C. will be met", "D. be meet"],
    correct: 2
  },
  {
    id: 151,
    text: "Q151: Nadia enjoys painting in her free time, and she has turned it into her favorite  .",
    options: ["A. subject", "B. hobby", "C. activity", "D. job"],
    correct: 1
  },
  {
    id: 152,
    text: "Q152: People can enjoy…. from multicultures today.",
    options: ["A. producers", "B. produce", "C. products", "D. production"],
    correct: 2
  },
  {
    id: 153,
    text: "Q153: Their business ..................... over by a new company last year.",
    options: ["A. is to be taken", "B. has been taken", "C. was taken", "D. is being taken"],
    correct: 2
  },
  {
    id: 154,
    text: "Q154: Her deep  into the novel s themes and characters impressed the entire book club.",
    options: ["A. insight", "B. mystery", "C. ocean", "D. adventure"],
    correct: 0
  },
  {
    id: 155,
    text: "Q155: All the food in the house ...................... by someone because there is no food now.",
    options: ["A. had been eaten", "B. should have been eaten", "C. must have been eaten", "D. had to be eaten"],
    correct: 2
  },
  {
    id: 156,
    text: "Q156: Maria is known for her adventurous spirit; she’s always eager to try new things and explore uncharted territories. She’s a true  .",
    options: ["A. Risk Taker", "B. Innovator", "C. Conformist", "D. Dreamer"],
    correct: 0
  },
  {
    id: 157,
    text: "Q157: I don't enjoy ..................by other people.",
    options: ["A. watched", "B. being watched", "C. be watched", "D. watching"],
    correct: 1
  },
  {
    id: 158,
    text: "Q158: To excel in both academics and extracurricular activities, students must work hard to  .",
    options: ["A. paint a masterpiece", "B. write a novel", "C. achieve a balance", "D. learn a new language"],
    correct: 2
  },
  {
    id: 159,
    text: "Q159: It .................... that companies will increase their prices.",
    options: ["A. is assumed", "B. assumes", "C. was assumed", "D. will be assumed"],
    correct: 0
  },
  {
    id: 160,
    text: "Q160: She was very disappointed when she realized she had  to attend the concert last night.",
    options: ["A. miss a chance", "B. missing a chance", "C. missed a chance", "D. misses a chance"],
    correct: 2
  },
  {
    id: 161,
    text: "Q161: A great deal of research .................. to find a cure for AIDS.",
    options: ["A. are done", "B. were done", "C. is being done", "D. have been done"],
    correct: 2
  },
  {
    id: 162,
    text: "Q162: In the context of effective writing, it’s important to  before beginning your essay to provide a clear sense of direction for your writing.",
    options: ["A. Use vocabulary", "B. Set a goal", "C. Proofread carefully", "D. Skip the planning stage"],
    correct: 1
  },
  {
    id: 163,
    text: "Q163: The latest ........ for consumers is a system that allows shoppers to check out their groceries for themselves.",
    options: ["A. innovator", "B. innovation", "C. innovator", "D. innovate"],
    correct: 1
  },
  {
    id: 164,
    text: "Q164: Some forms of this disease are ............ and can last for five years or more",
    options: ["A. moderate", "B. obese", "C. acute", "D. chronic"],
    correct: 3
  },
  {
    id: 165,
    text: "Q165:  feeling tired, he finished the marathon.",
    options: ["A. D) In spite of", "B. However", "C. In addition", "D. Despite"],
    correct: 0
  },
  {
    id: 166,
    text: "Q166: The day ........ I started work there was a disaster",
    options: ["A. which", "B. where", "C. that", "D. who"],
    correct: 2
  },
  {
    id: 167,
    text: "Q167: Which of the following phrases is used to describe the successful completion of a desired objective or ambition?",
    options: ["A. Accomplish a feat", "B. Heal a wound", "C. Achieve a goal", "D. Obtain a purpose"],
    correct: 2
  },
  {
    id: 168,
    text: "Q168: The developers. .................... a new institute on the outskirts of the town.",
    options: ["A. built", "B. builds", "C. built in", "D. building"],
    correct: 0
  },
  {
    id: 169,
    text: "Q169: Unfortunately, scientists have been unable to find a ...............for this disease.",
    options: ["A. research", "B. prevention", "C. cure", "D. disorder"],
    correct: 2
  },
  {
    id: 170,
    text: "Q170: He couldn’t finish the project,. ..................... he had worked hard",
    options: ["A. despite", "B. although", "C. however", "D. but"],
    correct: 1
  },
  {
    id: 171,
    text: "Q171: The man ......... interviewed you is the boss",
    options: ["A. that", "B. Which", "C. whose", "D. whom"],
    correct: 0
  },
  {
    id: 172,
    text: "Q172: This machine performs the same ........... as a washing machine but on a much larger scale.",
    options: ["A. function", "B. frame", "C. form", "D. feature"],
    correct: 0
  },
  {
    id: 173,
    text: "Q173: The man was put into an isolation ward because the disease was highly ………",
    options: ["A. harmful", "B. infected", "C. harmed", "D. infectious"],
    correct: 3
  },
  {
    id: 174,
    text: "Q174:  the fact that she studied for weeks, she didn't do well on the test.",
    options: ["A) Although", "B) But", "C) Despite", "D) However"],
    correct: 2
  },
  {
    id: 175,
    text: "Q175: The man ......... house was robbed has still not been paid by the insurance company",
    options: ["A. that", "B. whose", "C. which", "D. when"],
    correct: 1
  },
  {
    id: 176,
    text: "Q176: The Internet allows us to ......... enormous amounts of information without leaving the house.",
    options: ["A. scroll", "B. access", "C. supply", "D. accept"],
    correct: 1
  },
  {
    id: 177,
    text: "Q177: After several hours the doctor was finally able to give us his ……..",
    options: ["A. signs", "B. disease", "C. symptoms", "D. diagnosis"],
    correct: 3
  },
  {
    id: 178,
    text: "Q178: We decided to go for a hike  the rain forecast.",
    options: ["A) although", "B) however", "C) despite", "D) but"],
    correct: 2
  },
  {
    id: 179,
    text: "Q179: He's got three dogs, all of ...... are aggressive",
    options: ["A. which", "B. that", "C. where", "D. when"],
    correct: 0
  },
  {
    id: 180,
    text: "Q180: My new fridge has a little screen on the outside that ..... the internal and external temperature.",
    options: ["A. displays", "B. designs", "C. devises", "D. discovers"],
    correct: 0
  },
  {
    id: 181,
    text: "Q181: Eating fatty foods can damage your…………",
    options: ["A. unhealthy", "B. unhealth", "C. health", "D. healthy"],
    correct: 2
  },
  {
    id: 182,
    text: "Q182: I love pizza;  , I try not to eat it too often.",
    options: ["A) although", "B) despite", "C) however", "D) but"],
    correct: 2
  },
  {
    id: 183,
    text: "Q183: Who's moved the papers ........ I left on my desk?",
    options: ["A. whom", "B. who", "C. that", "D. where"],
    correct: 2
  },
  {
    id: 184,
    text: "Q184: If you have ........... ,you should avoid the food that make you ill.",
    options: ["A. attack", "B. fats", "C. Allergy", "D. sick"],
    correct: 2
  },
  {
    id: 185,
    text: "Q185: ............... are the elements that are used in preparation of a particular dish.",
    options: ["A. Ingredients", "B. food", "C. variety", "D. factors"],
    correct: 0
  },
  {
    id: 186,
    text: "Q186: .................... is a substance or ingredient that promotes growth, provides energy, and maintains life .",
    options: ["A. Ingredients", "B. energy", "C. fruits", "D. Nutrients"],
    correct: 3
  },
  {
    id: 187,
    text: "Q187: Being ............. or fat is having more body fat than is optimally healthy",
    options: ["A. funny", "B. sick", "C. thin", "D. Overweight"],
    correct: 3
  },
  {
    id: 188,
    text: "Q188: ................................ is an amount of one type of food that is given to one person.",
    options: ["A. Serving", "B. dessert", "C. food", "D. nutrients"],
    correct: 0
  },
  {
    id: 189,
    text: "Q189: Food scientists are called................",
    options: ["A. engineers", "B. coaches", "C. dietitians", "D. surgeons"],
    correct: 2
  },
  {
    id: 190,
    text: "Q190: He eats all the time , he has a very good ........... ",
    options: ["A. stomach", "B. need", "C. love", "D. appetite"],
    correct: 3
  },
  {
    id: 191,
    text: "Q191: Every mom should .................. her kids by giving them only healthy food.",
    options: ["A. play", "B. hit", "C. eat", "D. nourish"],
    correct: 3
  },
  {
    id: 192,
    text: "Q192: She passed the exam  she didn't study much.",
    options: ["A) but", "B) although", "C) however", "D) despite"],
    correct: 0
  },
  {
    id: 193,
    text: "Q193: The bomb exploded. ............... , nobody was killed.",
    options: ["A )However", "B) Since", "C) So", "D )In spite of"],
    correct: 2
  },
  {
    id: 194,
    text: "Q194: Sam will do his homework --------he won’t go out.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 0
  },
  {
    id: 195,
    text: "Q195: My grandmother set the table --------- called us for dinner.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 0
  },
  {
    id: 196,
    text: "Q196: Andrew won the race --------- he trained a lot.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 3
  },
  {
    id: 197,
    text: "Q197: The boy ......... bag was stolen is over there",
    options: ["A. who", "B. which", "C. that", "D. whose"],
    correct: 3
  },
  {
    id: 198,
    text: "Q198: I don’t want to drink that coffee ------- I don’t like coffee.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 3
  },
  {
    id: 199,
    text: "Q199: I studied a lot for the exam --------- I failed.",
    options: ["A) and", "B) or", "C) but", "D) because"],
    correct: 2
  },
  {
    id: 200,
    text: "Q200: I wanted to go to the party,  I had to work late.",
    options: ["A) although", "B) but", "C) despite", "D) however"],
    correct: 1
  },
  // ... بعد آخر سؤال (id:200) في المصفوفة نفسها
  {
    id: 201,
    text: "Q201 He solved all questions quickly -------- made mistakes.",
    options: ["and", "or", "but", "because"],
    correct: 2
  },
  {
    id: 202,
    text: "Q202 ............... Pete had promised to phone us, he forgot.",
    options: ["Since", "Although", "However", "Moreover"],
    correct: 1
  },
  {
    id: 203,
    text: "Q203 You wont be promoted ................ you work harder.",
    options: ["because", "if", "however", "unless"],
    correct: 3
  },
  {
    id: 204,
    text: "Q204 ................................... I arrived at the station, they attacked me.",
    options: ["As soon as", "Until", "Whenever", "While"],
    correct: 0
  },
  {
    id: 205,
    text: "Q205 I will be waiting for you .................................... you come.",
    options: ["and", "so", "until", "but"],
    correct: 2
  },
  {
    id: 206,
    text: "Q206 ....................... the storm, most domestic flights were delayed.",
    options: ["Owing to", "Although", "Despite of", "However"],
    correct: 0
  },
  {
    id: 207,
    text: "Q207 She was well-prepared for the interview, but unfortunately, she ........ an opportunity to show her leadership skills.",
    options: ["put", "miss", "set", "play"],
    correct: 1
  },
  {
    id: 208,
    text: "Q208 She couldnt decide between two job offers, so she had to ..........",
    options: ["make a decision", "take a nap", "cook dinner", "read a book"],
    correct: 0
  },
  {
    id: 209,
    text: "Q209 During the drama class, Helen was assigned to a ........ in the upcoming play.",
    options: ["meet", "miss", "achieve", "play"],
    correct: 3
  },
  {
    id: 210,
    text: "Q210 Many people are unhappy with their jobs and want to ........ a change.",
    options: ["take", "make", "buy", "learn"],
    correct: 1
  },
  {
    id: 211,
    text: "Q211 ........ the bad weather, we still had a great time on our vacation.",
    options: ["Although", "Despite", "However", "In spite of"],
    correct: 1
  },
  {
    id: 212,
    text: "Q212 Despite facing numerous challenges, Steven remained an ........ throughout the entire project.",
    options: ["Optimist", "Pessimist", "Realist", "Idealist"],
    correct: 0
  },
  {
    id: 213,
    text: "Q213 In order to be a successful teacher, it is essential to ........",
    options: ["set up", "daily routine", "meet a need", "put pressure"],
    correct: 2
  },
  {
    id: 214,
    text: "Q214 After a long week of work, Jamal enjoys ........ as a leisure activity to relax and unwind.",
    options: ["painting", "algebra", "email", "laundry"],
    correct: 0
  },
  {
    id: 215,
    text: "Q215 In the novel To Kill a Mockingbird, the author explores various ........ of racism and social injustice.",
    options: ["daily routine", "achievement", "settings", "aspects"],
    correct: 3
  },
  {
    id: 216,
    text: "Q216 In Great Expectations, the protagonist, Pip, goes through various ups and downs in his ........",
    options: ["Journey", "Adventure", "Life", "Dream"],
    correct: 2
  },
  {
    id: 217,
    text: "Q217 The doctor prescribed a ........ of medicine to treat the infection.",
    options: ["dose", "choice", "goal", "balance"],
    correct: 0
  },
  {
    id: 218,
    text: "Q218 Which of the following idiomatic expressions means to earn money in order to support oneself financially?",
    options: ["Hit the books", "Break the ice", "Make a living", "Burn the midnight oil"],
    correct: 2
  },
  {
    id: 219,
    text: "Q219 Shes very talented ........ she lacks confidence in herself.",
    options: ["although", "but", "despite", "however"],
    correct: 1
  },
  {
    id: 220,
    text: "Q220 In literature, a ........ is a writer or artist who seeks to portray life and society as it truly is.",
    options: ["protagonist", "antagonist", "romantic", "realist"],
    correct: 3
  },
  {
    id: 221,
    text: "Q221 How much people were there?",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 222,
    text: "Q222 How much people were there?",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 223,
    text: "Q223 Nice day, isnt it?",
    options: ["True", "false"],
    correct: 0
  },
  {
    id: 224,
    text: "Q224 Nice day, isnt it?",
    options: ["True", "false"],
    correct: 0
  },
  {
    id: 225,
    text: "Q225 They marring last year.",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 226,
    text: "Q226 They marring last year.",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 227,
    text: "Q227 What time did you leave",
    options: ["True", "false"],
    correct: 0
  },
  {
    id: 228,
    text: "Q228 What time did you leave",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 229,
    text: "Q229 They didnt began on time.",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 230,
    text: "Q230 They didnt began on time.",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 231,
    text: "Q231 I am quite keen ........... working in the tourist industry.",
    options: ["on", "in"],
    correct: 0
  },
  {
    id: 232,
    text: "Q232 Which one of these do you want?",
    options: ["false", "True"],
    correct: 1
  },
  {
    id: 233,
    text: "Q233 Which one of these do you want?",
    options: ["false", "True"],
    correct: 1
  },
  {
    id: 234,
    text: "Q234 I ................ love fashion.",
    options: ["very", "absolutely"],
    correct: 1
  },
  {
    id: 235,
    text: "Q235 How age is she?",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 236,
    text: "Q236 How age is she?",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 237,
    text: "Q237 I ...................... stand getting up early.",
    options: ["cant", "dont"],
    correct: 0
  },
  {
    id: 238,
    text: "Q238 What you do?",
    options: ["True", "false"],
    correct: 0
  },
  {
    id: 239,
    text: "Q239 What you do?",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 240,
    text: "Q240 We didnt have enough time.",
    options: ["True", "false"],
    correct: 1
  },
  {
    id: 241,
    text: "Q241 We didnt have enough time.",
    options: ["True", "false"],
    correct: 0
  },
  {
    id: 242,
    text: "Q242 Employee means .......",
    options: [
      "Someone who is paid regularly to work for a person or organisation.",
      "A person or organisation that pays workers to work for them."
    ],
    correct: 0
  },
  {
    id: 243,
    text: "Q243 Can you call me back later ? I ................. my assignment.",
    options: ["do", "doing", "am doing"],
    correct: 2
  },
  {
    id: 244,
    text: "Q244 Take an umbrella ........................... it rains while you are out.",
    options: ["if", "in case", "because", "for"],
    correct: 1
  },
  {
    id: 245,
    text: "Q245 I .......................... have tea than coffee.",
    options: ["rather", "would rather", "would", "prefer"],
    correct: 1
  },
  {
    id: 246,
    text: "Q246 Columbus discover America in 1492.",
    options: ["discovered", "Discovering.", "discover"],
    correct: 0
  },
  {
    id: 247,
    text: "Q247 She not plan a surprise party for her husband last year.",
    options: ["didnt plan", "wasnt plan", "didnt planned"],
    correct: 0
  },
  {
    id: 248,
    text: "Q248 How ........ do you get to school? By bus.",
    options: ["How", "What", "Where"],
    correct: 0
  },
  {
    id: 249,
    text: "Q249 Question for: I live in London",
    options: [
      "What do you live?",
      "Where do you live?",
      "When do you live?"
    ],
    correct: 1
  },
  {
    id: 250,
    text: "Q250 A: ........ did you do yesterday? B: I went shopping.",
    options: ["Where", "Who", "What"],
    correct: 2
  },
  {
    id: 251,
    text: "Q251 A: ........ ate the cake? B: Stewart ate it.",
    options: ["Why", "When", "who"],
    correct: 2
  },
  {
    id: 252,
    text: "Q252 ................. mom .............. a cake ?",
    options: ["Did bake", "Was bake", "Did baked"],
    correct: 0
  },
  {
    id: 253,
    text: "Q253 ................. will the train leave? At six oclock.",
    options: ["when", "Do", "Where", "Were"],
    correct: 0
  },
  {
    id: 254,
    text: "Q254 Guess the speaker: The biggest problem in my job is the number of cars in the city.",
    options: ["Sales rep.", "fashion designer.", "Motorcycle courier."],
    correct: 2
  },
  {
    id: 255,
    text: "Q255 I ........ at the bank two hours ago.",
    options: ["were", "was", "be"],
    correct: 1
  },
  {
    id: 256,
    text: "Q256 Do you get on well with her?",
    options: ["Yes, please.", "You are welcome.", "Yes, we have a lot in common."],
    correct: 2
  },
  {
    id: 257,
    text: "Q257 I fell off my bicycle ........ I wasnt carefull.",
    options: ["because", "so"],
    correct: 0
  },
  {
    id: 258,
    text: "Q258 My bedroom was very cold ........ I forgot to close the window.",
    options: ["and", "because", "so", "but"],
    correct: 1
  },
  {
    id: 259,
    text: "Q259 ........ did he learn dancing so well?",
    options: ["What", "Where", "Which", "Who"],
    correct: 1
  },
  {
    id: 260,
    text: "Q260 I usually ................. the bus to work because its easy and cheap.",
    options: ["am taking", "takes", "take"],
    correct: 2
  },
  {
    id: 261,
    text: "Q261 He needed to know everything. He was such a ........ child!",
    options: ["adventurous", "curious", "social", "brave"],
    correct: 1
  },
  {
    id: 262,
    text: "Q262 Mum didnt ........ you to go out! You have to stay in.",
    options: ["say", "promise", "allow", "tell"],
    correct: 3
  },
  {
    id: 263,
    text: "Q263 I dont really like eating ............. , I prefer to cook at home.",
    options: ["in", "out", "off", "for"],
    correct: 1
  },
  {
    id: 264,
    text: "Q264 Dont spend too much .......... on my present, just get me something cheap.",
    options: ["money", "and", "have", "go"],
    correct: 0
  },
  {
    id: 265,
    text: "Q265 You shouldnt ........ her, she is studying.",
    options: ["accept", "appear", "interrupt", "marry"],
    correct: 2
  },
  {
    id: 266,
    text: "Q266 Songs are a good ........ to learn English.",
    options: ["property", "staff", "opportunity", "people"],
    correct: 2
  },
  {
    id: 267,
    text: "Q267 Next year we should go on a long ........ to Paris.",
    options: ["vacation", "flexible", "mention", "shopping"],
    correct: 0
  },
  {
    id: 268,
    text: "Q268 Please, let me ........ out tonight.",
    options: ["will go", "going", "to go", "go"],
    correct: 3
  },
  {
    id: 269,
    text: "Q269 ........ did she scream? A ghost made her really scared.",
    options: ["Whose", "Where", "Why", "How"],
    correct: 2
  },
  {
    id: 270,
    text: "Q270 We like ........ to a museum at the weekend.",
    options: ["going", "to go", "goes"],
    correct: 0
  },
  {
    id: 271,
    text: "Q271 He didnt ............... me because I was behind the tree.",
    options: ["sees", "see", "saw", "will see"],
    correct: 1
  },
  {
    id: 272,
    text: "Q272 We ........ David in town a few days ago.",
    options: ["saw", "did see", "was saw", "did saw"],
    correct: 0
  },
  {
    id: 273,
    text: "Q273 ........ is work that you do without being paid to help people.",
    options: ["joke", "gossip", "voluntary"],
    correct: 2
  },
  {
    id: 274,
    text: "Q274 Its dangerous job. You ............................. your life everyday.",
    options: ["work", "rescue", "risk"],
    correct: 2
  },
  {
    id: 275,
    text: "Q275 When ..................... start work?",
    options: ["you do", "are you", "do you"],
    correct: 2
  },
  {
    id: 276,
    text: "Q276 When ............................. to the UK?",
    options: ["did you moved", "did you move", "moved you"],
    correct: 1
  },
  {
    id: 277,
    text: "Q277 I usually ............... to Helen when I have a problem.",
    options: ["am talking", "talk", "talked"],
    correct: 1
  },
  {
    id: 278,
    text: "Q278 We like to keep our prices low. This makes our .................. happy.",
    options: ["employee", "customers", "staff"],
    correct: 1
  },
  {
    id: 279,
    text: "Q279 At the moment I .............. a book about a young boy in Afghanistan.",
    options: ["going to red", "read", "am reading"],
    correct: 2
  },
  {
    id: 280,
    text: "Q280 What are your plans for the weekend? ................................. anything nice?",
    options: ["Do you do", "Did you do", "Are you doing?"],
    correct: 2
  },
  {
    id: 281,
    text: "Q281 I ............................. dinner tonight. Im just going to have a snack.",
    options: ["dont have", "dont having", "am not having"],
    correct: 2
  },
  {
    id: 282,
    text: "Q282 Im afraid Ella isnt here at the moment. Can I ................................. a message ?",
    options: ["take", "give", "make"],
    correct: 0
  },
  {
    id: 283,
    text: "Q283 What ....................... the time?",
    options: ["be", "are", "is"],
    correct: 2
  },
  {
    id: 284,
    text: "Q284 Bankers work in the field of ...",
    options: ["Entertainment", "Retail", "Accounts"],
    correct: 2
  },
  {
    id: 285,
    text: "Q285 Models and tailors work in ........",
    options: ["Retail", "Fashion", "Food industry"],
    correct: 1
  },
  {
    id: 286,
    text: "Q286 People work better when they are under..",
    options: ["press", "pressure", "presses"],
    correct: 1
  },
  {
    id: 287,
    text: "Q287 Anchors and actors is a type of ................. jobs",
    options: ["entertainment", "fashion", "retail"],
    correct: 0
  },
  {
    id: 288,
    text: "Q288 ............... you help me with this heavy box?",
    options: ["Will", "Whether", "Have", "Please"],
    correct: 0
  },
  {
    id: 289,
    text: "Q289 .............. you listening to it or shall I turn it off?",
    options: ["Have", "Are", "Do", "Has"],
    correct: 1
  },
  {
    id: 290,
    text: "Q290 How often do you ................ a snack ?",
    options: ["go", "spend", "have"],
    correct: 2
  },
  {
    id: 291,
    text: "Q291 We ............................................. our final exam at the moment.",
    options: ["take", "are taking", "took"],
    correct: 1
  },
  {
    id: 292,
    text: "Q292 My job is difficult , but I get a good ......................",
    options: ["customer", "task", "salary"],
    correct: 2
  },
  {
    id: 293,
    text: "Q293 I like to ................... shopping",
    options: ["do", "go", "have"],
    correct: 1
  },
  {
    id: 294,
    text: "Q294 I ................................ my assignment last night",
    options: ["finish", "didnt finish", "am finishing"],
    correct: 1
  },
  {
    id: 295,
    text: "Q295 Doctors ................................... their lives to protect us during COVID 19",
    options: ["rescue", "risk", "deal"],
    correct: 1
  },
  {
    id: 296,
    text: "Q296 - How often do you play tennis? - I ............................. it twice a week",
    options: ["plays", "play", "am playing"],
    correct: 1
  },
  {
    id: 297,
    text: "Q297 I am a ........................ I help people to stay fit and healthy",
    options: ["personal trainer", "fashion designer", "IT consultant"],
    correct: 0
  },
  {
    id: 298,
    text: "Q298 I dont like my ................................. He is a tough man.",
    options: ["boss", "salary", "task"],
    correct: 0
  },
  {
    id: 299,
    text: "Q299 He wants to work alone. He doesnt like working in a ............",
    options: ["online", "team", "desk"],
    correct: 1
  },
  {
    id: 300,
    text: "Q300 I like to spend time with my friends. Thats what ........................... me happy",
    options: ["makes", "make", "is making"],
    correct: 0
  },
  {
    id: 301,
    text: "Q301 She didnt ............................. to the gym last week",
    options: ["went", "go", "going"],
    correct: 1
  },
  {
    id: 301,
    text: "Q301 She didnt ............................. to the gym last week",
    options: ["went", "go", "going"],
    correct: 1
  },
  {
    id: 303,
    text: "Q303 We always go .......................",
    options: ["sports", "much money", "shopping"],
    correct: 2
  },
  {
    id: 304,
    text: "Q304 When he .................. her to marry him , she said yes .",
    options: ["asked", "got", "accepted"],
    correct: 0
  },
  {
    id: 305,
    text: "Q305 where are you from ?",
    options: ["Im from France", "Im fine thank you", "yes, it was great"],
    correct: 0
  },
  {
    id: 306,
    text: "Q306 I ................. in London now .",
    options: ["am living", "live", "lives"],
    correct: 0
  },
  {
    id: 307,
    text: "Q307 she always .................. a book to her son before he goes to sleep",
    options: ["reads", "read", "is reading"],
    correct: 0
  },
  {
    id: 308,
    text: "Q308 He doesnt like golf",
    options: ["he never plays it", "he usually plays it", "he always plays it"],
    correct: 0
  },
  {
    id: 310,
    text: "Q310 Ahmed can ............... with problems .",
    options: ["deal", "get", "rescue"],
    correct: 0
  },
  {
    id: 311,
    text: "Q311 I ........................... the news every morning .",
    options: ["am watching", "watch", "watches"],
    correct: 1
  },
  {
    id: 312,
    text: "Q312 she works hard during the week so she ..................... works at weekends.",
    options: ["rarely", "always", "usually"],
    correct: 0
  },
  {
    id: 313,
    text: "Q313 I ............. my job and my boss too.",
    options: ["likes", "am liking", "like"],
    correct: 2
  },
  {
    id: 314,
    text: "Q314 Dont work in that shop . The sales assisstants dont .............................. any holidays .",
    options: ["get", "risk", "deal"],
    correct: 0
  },
  {
    id: 315,
    text: "Q315 John loves to be an IT ....................... and says he enjoys dealing with computer problems .",
    options: ["consultant", "designer", "courier"],
    correct: 0
  },
  {
    id: 316,
    text: "Q316 people who always work under pressure often ................ their health",
    options: ["deal", "rescue", "risk"],
    correct: 2
  },
  {
    id: 317,
    text: "Q317 I ........... my degree last year .",
    options: ["finishing", "finished", "finish"],
    correct: 1
  },
  {
    id: 318,
    text: "Q318 He doesnt like fish . He .................... eats it .",
    options: ["usually", "always", "never"],
    correct: 2
  },
  {
    id: 319,
    text: "Q319 I ........... my training last year .",
    options: ["finished", "finishing", "finish"],
    correct: 0
  },
  {
    id: 320,
    text: "Q320 John ...................... early in the afternoon.",
    options: ["walks always", "always", "always walks"],
    correct: 2
  },
  {
    id: 321,
    text: "Q321 Tina ..................... early in the morning",
    options: ["always", "walks always", "always walks"],
    correct: 0
  },
  {
    id: 322,
    text: "Q322 Anna and Hannah .......... tennis on Sundays.",
    options: ["play", "playing", "plays"],
    correct: 0
  },
  {
    id: 323,
    text: "Q323 There .................... a big storm last night.",
    options: ["were", "was", "is"],
    correct: 1
  },
  {
    id: 324,
    text: "Q324 Joe ............ his emails every morning",
    options: ["checked", "checks", "checking"],
    correct: 1
  },
  {
    id: 325,
    text: "Q325 Molly usually ............. her emails at night",
    options: ["checked", "checks", "checking"],
    correct: 1
  },
  {
    id: 326,
    text: "Q326 Tim hates Nescafe , he ............. drinks it.",
    options: ["always", "never", "usually"],
    correct: 1
  },
  {
    id: 327,
    text: "Q327 John gets a ........................... for his good work",
    options: ["salary", "bonus", "task"],
    correct: 1
  },
  {
    id: 328,
    text: "Q328 He loves. .................... time with his family",
    options: ["spending", "going", "playing"],
    correct: 0
  },
  {
    id: 329,
    text: "Q329 .................... is your birthday? Its on July .",
    options: ["What", "When", "Where"],
    correct: 1
  },
  {
    id: 330,
    text: "Q330 .................. do you come to school by bus or by car?",
    options: ["when", "how", "why"],
    correct: 1
  },
  {
    id: 331,
    text: "Q331 Where ............... she live ?",
    options: ["do", "does", "is"],
    correct: 1
  },
  {
    id: 332,
    text: "Q332 We ............................. go on holidays last year .",
    options: ["dont", "werent", "didnt"],
    correct: 1
  },
  {
    id: 333,
    text: "Q333 We ............................. go to the shopping mall last year .",
    options: ["werent", "didnt", "dont"],
    correct: 1
  },
  {
    id: 334,
    text: "Q334 ................. are you studying English? Do you need it for your job ?",
    options: ["why", "how", "when"],
    correct: 0
  },
  {
    id: 335,
    text: "Q335 Rescue workers often. ...................... their lives to help other people in danger",
    options: ["save", "risk", "take care"],
    correct: 1
  },
  {
    id: 336,
    text: "Q336 ................. are you studying English? Do you need is for your job ?",
    options: ["when", "why", "how"],
    correct: 1
  },
  {
    id: 337,
    text: "Q337 They often. ............... a barbecue on Sundays.",
    options: ["spend", "have", "go"],
    correct: 1
  },
  {
    id: 338,
    text: "Q338 Rony ............. the guitar very well.",
    options: ["plays", "has", "goes"],
    correct: 0
  },
  {
    id: 339,
    text: "Q339 My daughter ............. the piano very well.",
    options: ["has", "plays", "goes"],
    correct: 1
  },
  {
    id: 340,
    text: "Q340 Where did you ............... ?",
    options: ["going", "went", "go"],
    correct: 2
  },
  {
    id: 341,
    text: "Q341 He proposed to her means .................",
    options: ["she accepted", "they met", "he asked her to marry him"],
    correct: 2
  },
  {
    id: 342,
    text: "Q342 They ........................ late for school",
    options: ["are always", "always are", "never are"],
    correct: 0
  },
  {
    id: 343,
    text: "Q343 I moved to a new house in 2019 .............. I didnt like my flat mate.",
    options: ["so", "and", "because"],
    correct: 2
  },
  {
    id: 344,
    text: "Q344 I wanted to learn Italian ,. ............. I could travel around the country.",
    options: ["because", "but", "so"],
    correct: 2
  },
  {
    id: 345,
    text: "Q345 I ............... a dinner for the party last night .",
    options: ["cooked", "went", "spend"],
    correct: 0
  },
  {
    id: 346,
    text: "Q346 I ............... a meal for some friends last night .",
    options: ["went", "spend", "cooked"],
    correct: 2
  },
  {
    id: 347,
    text: "Q347 A job you need to do is a .............",
    options: ["bonus", "task", "salary"],
    correct: 1
  },
  {
    id: 348,
    text: "Q348 The extra money given to a worker for his good work is a .............",
    options: ["bonus", "bonus", "salary"],
    correct: 0
  },
  {
    id: 349,
    text: "Q349 The extra money given to a worker for his good work is a .............",
    options: ["bonus", "salary", "task"],
    correct: 0
  },
  {
    id: 350,
    text: "Q350 Mark ................ in London.",
    options: ["lives", "live", "am living"],
    correct: 0
  },
  {
    id: 351,
    text: "Q351 A fixed , regular sum of money given to someone for doing a job is a ............",
    options: ["task", "bonus", "salary"],
    correct: 2
  },
  {
    id: 352,
    text: "Q352 A fixed , regular sum of money given to someone for doing a job is a ............",
    options: ["salary", "task", "bonus"],
    correct: 0
  },
  {
    id: 353,
    text: "Q353 .................................. is a person employed to report for a newspaper or broadcasting from abroad.",
    options: ["fashion designer", "actress", "foreign correspondent"],
    correct: 2
  },
  {
    id: 354,
    text: "Q354 Shes already .......................... her mother",
    options: ["as tall as", "so tall than", "tall than", "tall"],
    correct: 0
  },
  {
    id: 355,
    text: "Q355 I couldnt hear what she was ......................... .",
    options: ["telling", "calling", "speaking", "saying"],
    correct: 3
  },
  {
    id: 356,
    text: "Q356 I would like to go .......................... for my holiday next year.",
    options: ["in board", "outside", "abroad", "board"],
    correct: 2
  },
  {
    id: 357,
    text: "Q357 She was 14 on her birthday, ........................... she?",
    options: ["didnt", "did", "was", "wasnt"],
    correct: 3
  },
  {
    id: 358,
    text: "Q358 .......................... in the class speaks two languages",
    options: ["All of the students", "Students", "All students", "Everyone"],
    correct: 3
  },
  {
    id: 359,
    text: "Q359 I .......................... having breakfast when she knocked at the door.",
    options: ["was yet", "was still", "still was", "still"],
    correct: 1
  },
  {
    id: 360,
    text: "Q360 There isnt a good restaurant ........................... in this town.",
    options: ["nowhere", "somewhere", "anywhere", "where"],
    correct: 2
  },
  {
    id: 361,
    text: "Q361 Its late. Ask the waitress for the ......................... , John.",
    options: ["cost", "price", "bell", "bill"],
    correct: 3
  },
  {
    id: 362,
    text: "Q362 She never stops working. She works twelve hours .......................... day.",
    options: ["for", "by", "in", "a"],
    correct: 3
  },
  {
    id: 363,
    text: "Q363 The boss is too busy .......................... see her now.",
    options: ["for", "to", "", ""], // من الملف مفيهاش بدائل واضحة
    correct: 1
  },
  {
    id: 364,
    text: "Q364 Last year a lot of women preferred long skirts. But, this year short skirts are in ................ again.",
    options: ["fashion", "absence", "respect", "reply"],
    correct: 0
  },
  {
    id: 365,
    text: "Q365 What a lovely T-shirt youre ......................... !",
    options: ["greeting", "wearing", "peering", "leaving"],
    correct: 1
  },
  {
    id: 366,
    text: "Q366 He is not a skilled worker. He doesnt ......................... much.",
    options: ["earn", "afford", "pay", "gain"],
    correct: 0
  },
  {
    id: 367,
    text: "Q367 ........................ time are they going to come?",
    options: ["Whose", "What", "Which", "Whom"],
    correct: 2
  },
  {
    id: 368,
    text: "Q368 ........................ time are they going to come?",
    options: ["Whose", "Which", "What", "Whom"],
    correct: 1
  },
  {
    id: 369,
    text: "Q369 What is a company?",
    options: [
      "a place where many people works at desks.",
      "a person who manages the workers.",
      "a business that makes or sells things or provides services."
    ],
    correct: 2
  },
  {
    id: 370,
    text: "Q370 I ........ to the cinema three times last week.",
    options: ["was go", "did go", "went", "walk"],
    correct: 2
  },
  {
    id: 371,
    text: "Q371 I ........ to the cinema three times last week.",
    options: ["was go", "did go", "walk", "went"],
    correct: 3
  },
  {
    id: 372,
    text: "Q372 Office means .......... .",
    options: [
      "Something that you have to do.",
      "An organisation that sells something to people.",
      "A room or building where people work."
    ],
    correct: 2
  },
  {
    id: 373,
    text: "Q373 That would be great! ............................................. you soon.",
    options: ["Nice", "See", "Hear", "Meet"],
    correct: 2
  },
  {
    id: 374,
    text: "Q374 That would be great! ............................................. you soon.",
    options: ["Meet", "See", "Nice", "Hear"],
    correct: 1
  },
  {
    id: 375,
    text: "Q375 A/An ...................... advises companies on the best use of technology.",
    options: ["TV presenter", "fashion designer", "IT consultant"],
    correct: 2
  },
  {
    id: 376,
    text: "Q376 A/An .............. introduces a television programme.",
    options: ["TV presenter", "personal trainer", "foreign correspondent"],
    correct: 0
  },
  {
    id: 377,
    text: "Q377 Rescue workers. ............... their lives every day.",
    options: ["risk", "work", "go"],
    correct: 0
  },
  {
    id: 378,
    text: "Q378 Its a difficult job, but I .............. a good salary.",
    options: ["pay", "get", "sell"],
    correct: 1
  },
  {
    id: 379,
    text: "Q379 We need to ............. with these problems immediately before they get worse.",
    options: ["deal with", "risk", "work"],
    correct: 0
  },
  {
    id: 380,
    text: "Q380 Would you like to ............. dinner with me?",
    options: ["see", "have", "play"],
    correct: 1
  },
  {
    id: 381,
    text: "Q381 ................................... gave you the flowers? My best friend.",
    options: ["What", "When", "Who", "Which"],
    correct: 2
  },
  {
    id: 382,
    text: "Q382 ................................... gave you the flowers? My best friend.",
    options: ["Which", "Who", "What", "When"],
    correct: 1
  },
  {
    id: 383,
    text: "Q383 What is a salary?",
    options: [
      "extra money an employee gets.",
      "money you get regularly when you do a job.",
      "a person who manages the workers"
    ],
    correct: 1
  },
  {
    id: 384,
    text: "Q384 We ........ in the sea two weeks ago.",
    options: ["swim", "swims", "swam"],
    correct: 2
  },
  {
    id: 385,
    text: "Q385 We ........ in the sea two weeks ago.",
    options: ["swims", "swim", "swam"],
    correct: 2
  },
  {
    id: 386,
    text: "Q386 I ........ a letter to my pen pal yesterday.",
    options: ["wrote", "write", "writes"],
    correct: 0
  },
  {
    id: 388,
    text: "Q388 Columbus ........ America in 1492.",
    options: ["discover", "discovered", "Discovering."],
    correct: 1
  },
  {
    id: 389,
    text: "Q389 She ........ not plan a surprise party for her husband last year.",
    options: ["didnt plan", "wasnt plan", "didnt planned"],
    correct: 0
  },
  {
    id: 390,
    text: "Q390 ........ do you get to school?",
    options: ["How", "What", "Where"],
    correct: 0
  },
  {
    id: 391,
    text: "Q391 .................................? I live in London",
    options: [
      "When do you live?",
      "Where do you live?",
      "What do you live?"
    ],
    correct: 1
  },
  {
    id: 392,
    text: "Q392 Ahmed: ........ did you do yesterday? Lily: I went shopping.",
    options: ["Who", "Where", "What"],
    correct: 2
  },
  {
    id: 393,
    text: "Q393 A: ........ ate the cake? B: Stewart ate it.",
    options: ["Why", "When", "who"],
    correct: 2
  },
  {
    id: 394,
    text: "Q394 ................. mom .............. a cake ?",
    options: ["Did bake", "Was bake", "Did baked"],
    correct: 0
  },
  {
    id: 395,
    text: "Q395 ............................. will the train leave? At six oclock.",
    options: ["Do", "Where", "when", "Were"],
    correct: 2
  },
  {
    id: 396,
    text: "Q396 I ........ at the bank two hours ago.",
    options: ["was", "were", "be"],
    correct: 0
  },
  {
    id: 397,
    text: "Q397 Mark didnt ........ well last week.",
    options: ["feel", "feels", "felt"],
    correct: 0
  },
  {
    id: 398,
    text: "Q398 Mark didnt ........ well last week.",
    options: ["feel", "feels", "felt"],
    correct: 0
  },
  {
    id: 399,
    text: "Q399 Gary and his friend ........ me any emails last Sunday.",
    options: ["wasnt send", "sent not", "didnt send"],
    correct: 2
  },
  {
    id: 400,
    text: "Q400 Gary and his friend ........ not send me any emails last Sunday.",
    options: ["didnt send", "sent not", "wasnt send"],
    correct: 0
  },
  {
    id: 401,
    text: "Q401 Did you visit her yesterday? Yes,......",
    options: ["I visited", "I did", "I was"],
    correct: 1
  },
  {
    id: 402,
    text: "Q402 Did you visit her yesterday? Yes,......",
    options: ["I visited", "I did", "I was"],
    correct: 0
  },
  {
    id: 403,
    text: "Q403 My parents ........ angry last night because I ........ late.",
    options: ["were / were", "were / was", "was / was"],
    correct: 1
  },
  {
    id: 404,
    text: "Q404 My parents ........ angry last night because I ........ late.",
    options: ["were / were", "were / was", "was / was"],
    correct: 2
  },
  {
    id: 405,
    text: "Q405 She had a romantic relationship with a boy. She ..........",
    options: ["had a boyfriend", "had a brother", "working"],
    correct: 0
  },
  {
    id: 406,
    text: "Q406 She had a romantic relationship with a boy. She ..........",
    options: ["working", "had a brother", "had a boyfriend"],
    correct: 2
  },
  {
    id: 409,
    text: "Q409 He said yes to her proposal. He ..........",
    options: ["accepted", "refused", "left"],
    correct: 0
  },
  {
    id: 410,
    text: "Q410 He said yes to her proposal. He ..........",
    options: ["refused", "left", "accepted"],
    correct: 2
  },
  {
    id: 411,
    text: "Q411 They saw and talked to each other for the first time at a friend's house. They ............. at a friend's house.",
    options: ["met", "live", "study"],
    correct: 0
  },
  {
    id: 413,
    text: "Q413 She asked him to marry her. She ............................... to him.",
    options: ["proposed", "cleaned", "cooked"],
    correct: 0
  },
  {
    id: 414,
    text: "Q414 He asked her to marry him. He ............................... to her.",
    options: ["proposed", "cleaned", "cooked"],
    correct: 0
  },
  {
    id: 415,
    text: "Q415 ........................... legs does an insect have? An insect has six legs.",
    options: ["Which", "How many", "How much", "Where"],
    correct: 1
  },
  {
    id: 416,
    text: "Q416 ........................... legs does an insect have? An insect has six legs.",
    options: ["How many", "Which", "How much", "Where"],
    correct: 0
  },
  {
    id: 417,
    text: "Q417 Guess the speaker: I like my job because I travel the world and see important events.",
    options: ["Rescue worker", "Personal Trainer", "Foreign correspondent"],
    correct: 2
  },
  {
    id: 418,
    text: "Q418 They began to love each other. They ..........",
    options: ["fell in love", "happy", "excited"],
    correct: 0
  },
  {
    id: 420,
    text: "Q420 They became husband and wife. They ..........",
    options: ["got married", "got engaged", "got divorced"],
    correct: 0
  },
  {
    id: 422,
    text: "Q422 I don’t really like eating .........................., I prefer to cook at home.",
    options: ["out", "have", "on"],
    correct: 0
  },
  {
    id: 424,
    text: "Q424 Do you .................................. any musical instruments?",
    options: ["know", "play", "read"],
    correct: 1
  },
  {
    id: 425,
    text: "Q425 Do you .................................. any musical instruments?",
    options: ["know", "play", "read"],
    correct: 1
  },
  {
    id: 426,
    text: "Q426 Did you go anywhere nice ................................... holiday this year?",
    options: ["on", "in", "at"],
    correct: 0
  },
  {
    id: 427,
    text: "Q427 Did you go anywhere nice ................................... holiday this year?",
    options: ["on", "in", "at"],
    correct: 0
  },
  {
    id: 428,
    text: "Q428 I didn’t want to be late, .............................. I left home early.",
    options: ["so", "and", "but"],
    correct: 0
  },
  {
    id: 429,
    text: "Q429 I didn’t want to be late, .............................. I left home early.",
    options: ["and", "so", "but"],
    correct: 1
  },
  {
    id: 431,
    text: "Q431 Matt proposed to Fiona , ...................................... She said no.",
    options: ["but", "so", "and"],
    correct: 0
  },
  {
    id: 432,
    text: "Q432 I am studying medicine, ................................. I want to be a doctor.",
    options: ["to", "because", "for"],
    correct: 1
  },
  {
    id: 433,
    text: "Q433 I am studying medicine, ................................. I want to be a doctor.",
    options: ["because", "to", "for"],
    correct: 0
  },
  {
    id: 435,
    text: "Q435 Jon met Ella in an online group , ....................... They got on really well.",
    options: ["but", "because", "for"],
    correct: 1
  },
  {
    id: 436,
    text: "Q436 They got ............. last month. The wedding will be next year.",
    options: ["sick", "engaged", "married", "in love"],
    correct: 1
  },
  {
    id: 437,
    text: "Q437 They got ............. last month. The wedding will be next year.",
    options: ["sick", "in love", "engaged", "married"],
    correct: 2
  },
  {
    id: 438,
    text: "Q438 ....................... does your father work? At the hospital.",
    options: ["Where", "When", "Who", "Which"],
    correct: 0
  },
  {
    id: 439,
    text: "Q439 ....................... does your father work? At the hospital.",
    options: ["Where", "When", "Who", "Which"],
    correct: 0
  },
  {
    id: 440,
    text: "Q440 I’m going ................. a jazz band tonight. My sister says they’re really good.",
    options: ["to see", "watching", "see"],
    correct: 0
  },
  {
    id: 441,
    text: "Q441 We ........ in love as soon as we met.",
    options: ["fell", "feel", "felt", "had feeling"],
    correct: 0
  },
  {
    id: 442,
    text: "Q442 We ........ in love as soon as we met.",
    options: ["fell", "feel", "felt", "had feeling"],
    correct: 2
  },
  {
    id: 443,
    text: "Q443 Do you get on well with her?",
    options: ["Yes, please.", "You are welcome.", "Yes, we have a lot in common."],
    correct: 2
  },
  {
    id: 444,
    text: "Q444 What do people usually do before getting married?",
    options: ["get up", "split up", "get engaged", "fall out"],
    correct: 2
  },
  {
    id: 445,
    text: "Q445 What do people usually do before getting married?",
    options: ["get up", "split up", "fall out", "get engaged"],
    correct: 3
  },
  {
    id: 447,
    text: "Q447 I always................... gym on Tuesdays.",
    options: ["Go", "Go to the", "To go", "going"],
    correct: 1
  },
  {
    id: 448,
    text: "Q448 I was late for class this morning ........ the bus was late.",
    options: ["because", "but", "so", "and"],
    correct: 0
  },
  {
    id: 451,
    text: "Q451 I usually go home at four o’clock, then I watch TV for an hour.",
    options: ["and", "but", "because"],
    correct: 0
  },
  {
    id: 452,
    text: "Q452 We went to the airport, we forgot to bring our suitcases.",
    options: ["but", "and", "because", "so"],
    correct: 0
  },
  {
    id: 453,
    text: "Q453 We went to the airport, we forgot to bring our suitcases.",
    options: ["but", "and", "because", "so"],
    correct: 3
  },
  {
    id: 454,
    text: "Q454 I fell off my bicycle ........ I wasn’t careful.",
    options: ["because", "so", "and", "but"],
    correct: 0
  },
  {
    id: 455,
    text: "Q455 My bedroom was very cold ........ I forgot to close the window.",
    options: ["so", "because", "and", "but"],
    correct: 1
  },
  {
    id: 456,
    text: "Q456 She called her friend, ........ nobody answered the phone.",
    options: ["but", "and", "so", "because"],
    correct: 0
  },
  {
    id: 457,
    text: "Q457 .................... did he learn dancing so well?",
    options: ["Who", "Which", "Where", "What"],
    correct: 2
  },
  {
    id: 458,
    text: "Q458 They .................... a taxi to the airport an hour ago.",
    options: ["take", "will take", "taken", "took"],
    correct: 3
  },
  {
    id: 459,
    text: "Q459 They .................... a taxi to the airport an hour ago.",
    options: ["took", "taken", "will take", "take"],
    correct: 0
  },
  {
    id: 460,
    text: "Q460 We want to go ........ holiday next week.",
    options: ["on", "to", "at", "in"],
    correct: 0
  },
  {
    id: 461,
    text: "Q461 We want to go ........ holiday next week.",
    options: ["to", "at", "on", "in"],
    correct: 2
  },
  {
    id: 462,
    text: "Q462 He needed to know everything. He was such a ........ child!",
    options: ["social", "brave", "curious", "adventurous"],
    correct: 2
  },
  {
    id: 463,
    text: "Q463 Mum didn’t ........ you to go out! You have to stay in.",
    options: ["allow", "promise", "say", "tell"],
    correct: 0
  },
  {
    id: 464,
    text: "Q464 I don’t really like eating ............. , I prefer to cook at home.",
    options: ["in", "off", "for", "out"],
    correct: 3
  },
  {
    id: 465,
    text: "Q465 Don’t spend too much .......... on my present, just get me something cheap.",
    options: ["have", "shopping", "money", "go"],
    correct: 2
  },
  {
    id: 466,
    text: "Q466 You shouldn’t ........ her, she is studying.",
    options: ["appear", "marry", "interrupt", "accept"],
    correct: 2
  },
  {
    id: 467,
    text: "Q467 Songs are a good ........ to learn English.",
    options: ["opportunity", "property", "staff", "people"],
    correct: 0
  },
  {
    id: 468,
    text: "Q468 Next year we should go on a long ........ to Paris.",
    options: ["vacation", "shopping", "flexible", "mention"],
    correct: 0
  },
  {
    id: 469,
    text: "Q469 Please, let me ........ out tonight.",
    options: ["will go", "going", "to go", "go"],
    correct: 3
  },
  {
    id: 470,
    text: "Q470 .................. did she scream? A ghost made her scream really scared.",
    options: ["Whose", "Where", "How", "Why"],
    correct: 3
  },
  {
    id: 471,
    text: "Q471 What do you usually do when you have time .......... ?",
    options: ["off", "at", "in", "on"],
    correct: 0
  },
  {
    id: 472,
    text: "Q472 What do you usually do when you have time .......... ?",
    options: ["off", "on", "in", "at"],
    correct: 0
  },
  {
    id: 473,
    text: "Q473 He didn’t ............... me because I was behind the tree",
    options: ["will see", "sees", "see", "saw"],
    correct: 2
  },
  {
    id: 474,
    text: "Q474 We ........ David in town a few days ago.",
    options: ["saw", "did see", "did saw", "was saw"],
    correct: 0
  },
  {
    id: 475,
    text: "Q475 I can’t say who ........ the answer.",
    options: ["knows", "know", "is knowing", "now"],
    correct: 0
  },
  {
    id: 476,
    text: "Q476 Next month ........ twenty-one.",
    options: ["will have", "is going", "will going to be", "will be"],
    correct: 3
  },
  {
    id: 477,
    text: "Q477 Did John ........ with the band yesterday?",
    options: ["song", "sang", "sing", "sung"],
    correct: 2
  },
  {
    id: 478,
    text: "Q478 Last week John ........ his leg.",
    options: ["felt and broke", "felt and broken", "fell and broken", "fell and broke"],
    correct: 3
  },
  {
    id: 479,
    text: "Q479 When did you ........ to see me last?",
    options: ["come", "go", "went", "came"],
    correct: 0
  },
  {
    id: 480,
    text: "Q480 ........ the homework.",
    options: [
      "Not every student does",
      "Not every student do",
      "Not every students does",
      "every students does"
    ],
    correct: 0
  },
  {
    id: 481,
    text: "Q481 Are you going to work?",
    options: [
      "No, I take the bus",
      "No, to the shops.",
      "No, to the shopping.",
      "No, I don’t"
    ],
    correct: 1
  },
  {
    id: 482,
    text: "Q482 Have you got any idea ........ the first prize?",
    options: ["what got", "who got", "how got", "got"],
    correct: 1
  },
  {
    id: 483,
    text: "Q483 What ................. will happen tomorrow?",
    options: ["did you think", "do you think", "have you think", "will you think"],
    correct: 1
  },
  {
    id: 484,
    text: "Q484 One can infer from the passage that actually, the history of printing ..................",
    options: [
      "runs parallel to the history of books",
      "can be traced back well before the time of Gutenberg",
      "first begins with Gutenberg’s invention",
      "has always been associated with Germany"
    ],
    correct: 1
  },
  {
    id: 485,
    text: "Q485 It is emphasized in the passage that the basic new feature of Gutenberg's printing press ..............",
    options: [
      "was that the printing of books was less costly although it took a long time to do",
      "was that all the pages of a book were printed at the same time",
      "was the use of metal letters that could be moved into different positions",
      "was that it could easily be operated by unskilled workmen"
    ],
    correct: 2
  },
  {
    id: 486,
    text: "Q486 It can be understood from the passage that the printing technique introduced by Gutenberg .................",
    options: [
      "was not used outside Germany for a long time",
      "made printing more complicated and time consuming",
      "speeded up the printing of books",
      "was not as important as it has often been thought"
    ],
    correct: 2
  },
  {
    id: 487,
    text: "Q487 The author stresses that one way in which rural life might be made more attractive .........",
    options: [
      "has already been tried namely improved education services",
      "has been suggested by those migrating to the towns",
      "would be to set up better medical facilities",
      "has been regarded by some as a threat to the progress of industrialization"
    ],
    correct: 2
  },
  {
    id: 492,
    text: "Q492 Of all the countries in the world, it is those in Africa ........",
    options: [
      "which have taken the most drastic measures to prevent population growth",
      "that are most threatened by food shortages",
      "that are most conscious of the need to preserve the environment",
      "in which poverty has been greatly reduced through agricultural development"
    ],
    correct: 1
  },
  {
    id: 493,
    text: "Q493 According to the passage, it is anticipated that ........",
    options: [
      "food production will double in the years ahead",
      "the per capita income in African countries will continue to increase",
      "all the African countries will soon solve all their population problems",
      "unless serious measures are taken, the poor countries of the world will be faced with famine"
    ],
    correct: 3
  },
  {
    id: 494,
    text: "Q494 According to the text, there has been a great deal of economic interest in the Amazon basin ............",
    options: [
      "since many investors have lost money in the region",
      "because the region has a wealth of raw materials",
      "but very few people have actually invested money there",
      "and the interest is still growing rapidly"
    ],
    correct: 1
  },
  {
    id: 495,
    text: "Q495 One can understand from the text that the Amazon basin ............",
    options: [
      "is fast becoming one of the world’s major industrial regions",
      "still remains a challenge to businessmen and does not give easy profits",
      "is producing less and less in the way of raw materials",
      "is producing less and less in the way of raw materials"
    ],
    correct: 1
  },
  {
    id: 500,
    text: "Q500 It is argued in the passage that ........",
    options: [
      "with the exception of African countries, the global production of food is adequate and likely to continue so",
      "the conservation of land resources is of minor importance",
      "agricultural development will presently put an end to global food shortages",
      "changes in world climate are increasing the problems of food production"
    ],
    correct: 0
  },
  {
    id: 501,
    text: "Q501 That's the hotel ........................... we stayed last year.",
    options: ["where", "whose", "which", "who"],
    correct: 0
  },
  {
    id: 502,
    text: "Q502 You nearly had an accident. You ........................... drive more carefully.",
    options: ["had", "ought", "have", "should"],
    correct: 3
  },
  {
    id: 503,
    text: "Q503 I had fallen asleep and didn't realise at first that the phone ......................... .",
    options: ["rang", "ring", "was ringing", "rings"],
    correct: 2
  },
  {
    id: 504,
    text: "Q504 They will never agree because they hate .......................... other.",
    options: ["one", "every", "two", "each"],
    correct: 3
  },
  {
    id: 505,
    text: "Q505 The furniture for their house has cost them a large ........................... of money.",
    options: ["number", "amount", "piece", "lot"],
    correct: 1
  },
  {
    id: 506,
    text: "Q506 Would you mind .......................... the children while I'm out?",
    options: ["looking after", "looking", "looking for", "looking forward"],
    correct: 0
  },
  {
    id: 507,
    text: "Q507 Good .......................... ! I hope you win.",
    options: ["wish", "luck", "lock", "look"],
    correct: 1
  },
  {
    id: 508,
    text: "Q508 Mary wants to know if she can bring a friend of ........................... to the party.",
    options: ["hers", "she", "her", "his"],
    correct: 0
  },
  {
    id: 509,
    text: "Q509 I broke a .......................... while I was doing the washing-up.",
    options: [
      "a glass of milk",
      "a glass out milk",
      "a glass for milk",
      "a milk glass"
    ],
    correct: 2
  },
  {
    id: 510,
    text: "Q510 She's got a much more interesting .......................... in the company now.",
    options: ["occupation", "work", "job", "employ"],
    correct: 2
  },
  {
    id: 511,
    text: "Q511 I'll be sad when I have to give ........................... playing tennis.",
    options: ["up", "out", "at", "in"],
    correct: 0
  },
  {
    id: 512,
    text: "Q512 We had a lovely time. It was ........................... good party.",
    options: ["so", "such a", "too", "such"],
    correct: 1
  },
  {
    id: 513,
    text: "Q513 That man .......................... my purse",
    options: ["robbed", "robbed me", "stole me", "stole"],
    correct: 1
  },
  {
    id: 514,
    text: "Q514 I'm going to the supermarket ........................... a few things.",
    options: ["to buying", "for buy", "to buy", "buy"],
    correct: 2
  },
  {
    id: 515,
    text: "Q515 I'll ring you when I .......................... the hotel",
    options: ["arrive at", "arrive of", "arrive for", "arrive out"],
    correct: 0
  },
  {
    id: 516,
    text: "Q516 My brother, ........................... lives in Spain, is coming to visit us.",
    options: ["who", "whose", "which", "how"],
    correct: 0
  },
  {
    id: 517,
    text: "Q517 Would you like some more coffee? There's still ........................... left.",
    options: ["a few", "little", "few", "a little"],
    correct: 3
  },
  {
    id: 519,
    text: "Q519 I .......................... watching that programme because it's very interesting.",
    options: ["enjoy", "plus", "please", "pleasure"],
    correct: 0
  },
  {
    id: 520,
    text: "Q520 Both .......................... play tennis very well",
    options: ["them", "of them", "their", "they"],
    correct: 1
  },
  {
    id: 521,
    text: "Q521 ....................... , there were no houses here",
    options: [
      "A hundred years ago",
      "For hundred years ago",
      "Since hundred years ago",
      "A hundred years"
    ],
    correct: 0
  },
  {
    id: 522,
    text: "Q522 I don't allow my children .......................... so badly",
    options: ["behaviour", "to behave", "behaves", "behaved"],
    correct: 1
  },
  {
    id: 523,
    text: "Q523 Can you lend me .......................... scissors?",
    options: ["a pair of", "a couple", "a", "twice"],
    correct: 0
  },
  {
    id: 524,
    text: "Q524 It will cost a lot of money to have ........",
    options: [
      "that work been",
      "that work done",
      "that work go",
      "that work made"
    ],
    correct: 1
  },
  {
    id: 525,
    text: "Q525 A(n) ................ does oral translation from one language to another.",
    options: ["transporter", "interpreter", "reporter", "translate"],
    correct: 1
  },
  {
    id: 526,
    text: "Q526 I have broken your ........, but don’t worry I’ll fix it with this glue.",
    options: ["vase", "balcony", "window", "wallet"],
    correct: 0
  },
  {
    id: 527,
    text: "Q527 Then it started to rain heavily and everyone ran for ............... .",
    options: ["drought", "guard", "shelter", "shadow"],
    correct: 2
  },
  {
    id: 528,
    text: "Q528 ................ so much of their time together has deepened their friendship.",
    options: ["Spending", "Wasting", "Arguing", "Saving"],
    correct: 0
  },
  {
    id: 529,
    text: "Q529 Philosophers try to find out the ................. of life.",
    options: ["sadness", "length", "weight", "meaning"],
    correct: 3
  },
  {
    id: 530,
    text: "Q530 The winner of the competition is going to receive a ................ of 20 000.",
    options: ["cost", "reward", "price", "fare"],
    correct: 1
  },
  {
    id: 531,
    text: "Q531 Someone pushed him from ................. and he fell over",
    options: ["across", "behind", "over", "below"],
    correct: 1
  },
  {
    id: 532,
    text: "Q532 Oh, he’s so big-headed. I can’t .................................. him.",
    options: ["stand", "across", "swear", "spread"],
    correct: 0
  },
  {
    id: 533,
    text: "Q533 Now, ................. the ball to the person on your right.",
    options: ["throw", "jump", "burst", "pull"],
    correct: 0
  },
  {
    id: 534,
    text: "Q534 My memories of you are so warm and ................. that I am sure I can never forget you.",
    options: ["fore", "gear", "famous", "deep"],
    correct: 3
  },
  {
    id: 535,
    text: "Q535 We do not have adequate information to make a decision. Adequate means ............... .",
    options: ["enough", "good", "weak", "strong"],
    correct: 0
  },
  {
    id: 536,
    text: "Q536 They treated him ........ a king when he won all that money.",
    options: ["like", "like he was", "as", "as being"],
    correct: 2
  },
  {
    id: 537,
    text: "Q537 Some people have never known ................ it is like to be free.",
    options: ["who", "what", "that", "where"],
    correct: 1
  },
  {
    id: 538,
    text: "Q538 Can you tell us ................. your purpose is in visiting the country at this time of the year?",
    options: ["why", "what", "how", "where"],
    correct: 1
  },
  {
    id: 539,
    text: "Q539 Yes, you may borrow my pocket-knife ................. you don’t cut yourself with it.",
    options: ["as long as", "as soon as", "however", "so"],
    correct: 0
  },
  {
    id: 540,
    text: "Q540 Measles ............... considered a dangerous disease ............... longer.",
    options: ["is / any", "are / any", "is not / any", "are not / any"],
    correct: 2
  },
  {
    id: 541,
    text: "Q541 ............... we found in the drawer was completely useless.",
    options: ["How", "What", "When", "Where"],
    correct: 1
  },
  {
    id: 542,
    text: "Q542 The news of another terrorist bomb attack ............... received here early on Monday.",
    options: ["have been", "are", "was", "were"],
    correct: 2
  },
  {
    id: 543,
    text: "Q543 If you ............... stop this nonsense at once, ............... tell your pa when he comes home.",
    options: [
      "didn’t / I’d",
      "will / will",
      "will / I won’t",
      "don’t / will"
    ],
    correct: 3
  },
  {
    id: 544,
    text: "Q544 The new system is more efficient and ................ than the old one.",
    options: ["less cheap", "less expensive", "cheap", "cheapest"],
    correct: 1
  },
  {
    id: 545,
    text: "Q545 He isn’t ........ to reach the ceiling.",
    options: ["enough tall", "tall enough", "as tall", "as tall as"],
    correct: 1
  },
  {
    id: 546,
    text: "Q546 The work ....................... under extremely difficult conditions.",
    options: ["done", "had done", "had to be done", "is doing"],
    correct: 2
  },
  {
    id: 547,
    text: "Q547 Oh, I’m exhausted. ............... you give me a hand with this heavy box and help me carry it upstairs?",
    options: ["would", "must", "have", "please"],
    correct: 0
  },
  {
    id: 548,
    text: "Q548 You must all look after................ on your trip back home.",
    options: ["yourself", "yours", "yourselves", "your self"],
    correct: 2
  },
  {
    id: 549,
    text: "Q549 ............... beautifully she dances tonight!",
    options: ["Who", "What", "Why", "How"],
    correct: 3
  },
  {
    id: 550,
    text: "Q550 Did your friend formerly ............... live here?",
    options: ["use to", "used to", "using to", "uses to"],
    correct: 1
  },
  {
    id: 551,
    text: "Q551 Don’t you think she is old ......................... to decide on this matter for herself?",
    options: ["enough", "too", "so", "yet"],
    correct: 0
  },
  {
    id: 552,
    text: "Q552 ............... 1999 that somebody first pointed out the probable future problems this scheme would involve.",
    options: ["During", "It was in", "When", "In"],
    correct: 1
  },
  {
    id: 553,
    text: "Q553 I'm now going to give you 10 tips for running a really successful website.",
    options: ["worthless", "worthy", "worth", "invaluable"],
    correct: 3
  },
  {
    id: 554,
    text: "Q554 I've told him several times but he doesn't understand.",
    options: ["already", "yet", "still", "no longer"],
    correct: 2
  },
  {
    id: 555,
    text: "Q555 The doctors tried everything they could to ............. the patient's blood pressure.",
    options: ["save", "reduce", "produce", "praise"],
    correct: 1
  },
  {
    id: 556,
    text: "Q556 Further research is needed to find out what side .................. this pill has on a person’s digestive system.",
    options: ["reflects", "affects", "defects", "effects"],
    correct: 3
  },
  {
    id: 557,
    text: "Q557 His new appointment takes ............... from the beginning of next month.",
    options: ["post", "place", "position", "happen"],
    correct: 1
  },
  {
    id: 558,
    text: "Q558 I don’t think that was a very ...................... decision.",
    options: ["magical", "huge", "enormous", "wise"],
    correct: 3
  },
  {
    id: 559,
    text: "Q559 No, I ............... buy a new one. My old watch was working perfectly after all.",
    options: ["don’t need", "had not", "should not", "would have"],
    correct: 0
  },
  {
    id: 560,
    text: "Q560 Why didn’t you send him an invitation? I ......................... send him one, but I think it must have got lost in the mail.",
    options: ["can", "would", "could", "did"],
    correct: 3
  },
  {
    id: 561,
    text: "Q561 Leave it to your daughter, and she’ll get ......................... with either a davul-player or a zurna-player.",
    options: ["interest", "engaged", "friendly", "interested"],
    correct: 1
  },
  {
    id: 562,
    text: "Q562 There are some very funny-looking objects in the box. But, ............... they are, I can spare no time to inspect them now.",
    options: ["whenever", "whosever", "whatever", "whoever"],
    correct: 2
  },
  {
    id: 563,
    text: "Q563 The man ................ robbed the bank has been arrested.",
    options: ["have robbed", "could robbed", "has robbed", "will rob"],
    correct: 2
  },
  {
    id: 564,
    text: "Q564 He has already left when we ............. there.",
    options: ["gets", "got", "go", "goes"],
    correct: 1
  },
  {
    id: 565,
    text: "Q565 .............. birds can fly very high in the sky",
    options: ["The", "A", "An", "no article"],
    correct: 3
  },
  {
    id: 566,
    text: "Q566 Don’t make noise. Your father wants to get ......................... sleep.",
    options: ["any", "many", "more", "some"],
    correct: 3
  },
  {
    id: 567,
    text: "Q567 .............. front door of ................. house was damaged.",
    options: ["The / A", "The / the", "A / The", "A / the"],
    correct: 1
  },
  {
    id: 568,
    text: "Q568 This ............... look like my umbrella; it ................. yours.",
    options: [
      "doesn’t / must be",
      "isn’t / must be",
      "isn’t / must not be",
      "won’t / must be"
    ],
    correct: 1
  },
  {
    id: 569,
    text: "Q569 .............. would ever need such a stupid machine?",
    options: ["Who", "Whose", "Which", "Whom"],
    correct: 0
  },
  {
    id: 570,
    text: "Q570 Would you like .............. more coffee? I'd like you to have ................. more.",
    options: ["any / any", "some / some", "any / some", "some / any"],
    correct: 2
  },
  {
    id: 571,
    text: "Q571 When Patricia ........ into her car, she remembered she ........ the water boiler on.",
    options: [
      "getting / has left",
      "was getting / has left",
      "was getting / left",
      "got / has left"
    ],
    correct: 3
  },
  {
    id: 572,
    text: "Q572 Let's forget about it all, ......................... ?",
    options: ["have we", "shall we", "lets we", "won’t we"],
    correct: 1
  },
  {
    id: 573,
    text: "Q573 Have you ever been to Scotland? – Yes, I ........ last year.",
    options: ["have gone", "was", "were", "did"],
    correct: 1
  },
  {
    id: 574,
    text: "Q574 What ........ behind the house when you were a child?",
    options: ["is there", "are there", "was there", "have there"],
    correct: 2
  },
  {
    id: 575,
    text: "Q575 This is ................ exciting book I've ever read in my life!",
    options: ["more", "most", "the more", "the most"],
    correct: 3
  },
  {
    id: 576,
    text: "Q576 Jack ........ his thick coat because it was snowing",
    options: ["put on", "puts on", "take on", "take off"],
    correct: 0
  },
  {
    id: 577,
    text: "Q577 What date is it? – It’s ..........",
    options: [
      "the fourth of July",
      "fourth July",
      "of July the fourth",
      "the July fourth"
    ],
    correct: 0
  },
  {
    id: 578,
    text: "Q578 Whose is this? – It’s ........",
    options: ["her", "your", "my", "mine"],
    correct: 3
  },
  {
    id: 579,
    text: "Q579 ........ clever people!",
    options: ["How", "So", "What", "Who"],
    correct: 0
  },
  {
    id: 580,
    text: "Q580 They gave ........",
    options: [
      "the girls some books",
      "some books the girls",
      "to them some books",
      "to the girls some books"
    ],
    correct: 0
  },
  {
    id: 581,
    text: "Q581 How’s the old man?",
    options: [
      "Mr. Smith is the old man.",
      "He’s much better",
      "That’s him",
      "He’s sixty-five."
    ],
    correct: 1
  },
  {
    id: 582,
    text: "Q582 I’d rather have it grilled ................. boiled",
    options: ["than", "for", "too", "yet"],
    correct: 0
  },
  {
    id: 583,
    text: "Q583 The world ........ a lot since the days we were children.",
    options: ["have changed", "changes", "changes", "has changed"],
    correct: 3
  },
  {
    id: 594,
    text: "Q594 Choose the right question for the answer: He lives near the city.",
    options: [
      "Where does he lives?",
      "Where he does live?",
      "Where does he live ?"
    ],
    correct: 2
  },
  {
    id: 595,
    text: "Q595 Choose the right question for the answer: He works near the city.",
    options: [
      "Where does he works?",
      "Where he does work?",
      "Where does he work ?"
    ],
    correct: 2
  },
  {
    id: 596,
    text: "Q596 Khaled .................. on a holiday .",
    options: ["eats", "has", "goes"],
    correct: 2
  }

];

// عناصر DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const quizContainer = document.getElementById("quiz-container");
const prevBtn = document.getElementById("prev-btn");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");
const pageIndicator = document.getElementById("page-indicator");
const timerIndicator = document.getElementById("timer-indicator");

const questionCountInput = document.getElementById("question-count");
const startBtn = document.getElementById("start-btn");
const modePills = document.querySelectorAll(".pill");

const scoreText = document.getElementById("score-text");
const correctCountSpan = document.getElementById("correct-count");
const wrongCountSpan = document.getElementById("wrong-count");
const timeSpentSpan = document.getElementById("time-spent");
const retrySameBtn = document.getElementById("retry-same");
const newExamBtn = document.getElementById("new-exam");

// حالة الامتحان
let selectedMode = "mixed";
let currentSet = [];
let currentIndex = 0;
let answers = {}; // {id: chosenIndex}
let checked = {}; // {id: true}
let timerId = null;
let startTime = null;

// اختيار المود
modePills.forEach((pill) => {
  pill.addEventListener("click", (e) => {
    e.preventDefault();
    modePills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedMode = pill.dataset.mode;
  });
});

// دوال مساعدة
function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function pickQuestionSet(count, mode) {
  const max = questions.length;
  const limitedCount = Math.min(count, max);

  if (mode === "sequential") {
    return questions.slice(0, limitedCount);
  }

  const shuffled = shuffle(questions);
  return shuffled.slice(0, limitedCount);
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

// تشغيل صوت باستخدام Web Audio API
function playSafe(soundType) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (soundType === "correct") {
      // صوت مرح - نغمات عالية
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.08);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.15);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + 0.25);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.25);
    } else if (soundType === "wrong") {
      // صوت حزين - نغمات منخفضة
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(250, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + 0.35);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.35);
    }
  } catch (e) {
    // تجاهل الأخطاء
  }
}

// رسم سؤال واحد
function renderQuestion() {
  const q = currentSet[currentIndex];
  if (!q) return;

  quizContainer.innerHTML = "";

  const block = document.createElement("div");
  block.className = "question-block";

  const meta = document.createElement("div");
  meta.className = "question-meta";
  meta.textContent = `Question ${currentIndex + 1} of ${currentSet.length}`;
  block.appendChild(meta);

  const qText = document.createElement("div");
  qText.className = "question-text";
  qText.textContent = q.text;
  block.appendChild(qText);

  const ul = document.createElement("ul");
  ul.className = "options";

  const letters = ["A", "B", "C", "D"];

  q.options.forEach((opt, idx) => {
    const li = document.createElement("li");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = idx;
    input.id = `opt-${idx}`;

    const card = document.createElement("div");
    card.className = "option-card";

    const badge = document.createElement("div");
    badge.className = "option-badge";
    badge.textContent = letters[idx] || idx + 1;

    const spanText = document.createElement("div");
    spanText.className = "option-text";
    spanText.textContent = opt;

    card.appendChild(badge);
    card.appendChild(spanText);

    if (answers[q.id] === idx) {
      card.classList.add("selected");
      if (checked[q.id]) {
        if (idx === q.correct) {
          card.classList.add("correct");
        } else {
          card.classList.add("wrong");
        }
      }
    }

    card.addEventListener("click", () => {
      // تسجيل الإجابة
      answers[q.id] = idx;
      checked[q.id] = true;

      // إزالة ستايل القديم من كل الأوبشنز
      ul.querySelectorAll(".option-card").forEach((c) => {
        c.classList.remove("selected", "correct", "wrong");
      });

      card.classList.add("selected");

      // تصحيح تلقائي + صوت
      const fb = block.querySelector(".feedback");
      if (idx === q.correct) {
        card.classList.add("correct");
        if (fb) {
          fb.textContent = "Correct!";
          fb.className = "feedback correct";
        }
        playSafe("correct");
      } else {
        card.classList.add("wrong");
        if (fb) {
          fb.textContent = `Wrong. Correct answer is: ${q.options[q.correct]}`;
          fb.className = "feedback wrong";
        }
        playSafe("wrong");
      }
    });

    const label = document.createElement("label");
    label.htmlFor = input.id;
    label.appendChild(card);

    li.appendChild(input);
    li.appendChild(label);
    ul.appendChild(li);
  });

  block.appendChild(ul);

  const feedback = document.createElement("div");
  feedback.className = "feedback";
  block.appendChild(feedback);

  if (checked[q.id]) {
    const chosen = answers[q.id];
    if (chosen === q.correct) {
      feedback.textContent = "Correct!";
      feedback.className = "feedback correct";
    } else {
      feedback.textContent = `Wrong. Correct answer is: ${q.options[q.correct]}`;
      feedback.className = "feedback wrong";
    }
  }

  quizContainer.appendChild(block);

  pageIndicator.textContent = `${currentIndex + 1}/${currentSet.length}`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentSet.length - 1;
}

// حساب النتيجة النهائية
function calculateResult() {
  let correct = 0;
  currentSet.forEach((q) => {
    if (answers[q.id] === q.correct) correct++;
  });
  const total = currentSet.length;
  const wrong = total - correct;
  const percentage = Math.round((correct / total) * 100);

  const now = new Date();
  const seconds = startTime ? Math.floor((now - startTime) / 1000) : 0;

  scoreText.textContent = `You scored ${correct} out of ${total} (${percentage}%).`;
  correctCountSpan.textContent = correct;
  wrongCountSpan.textContent = wrong;
  timeSpentSpan.textContent = formatTime(seconds);
}

// تايمر
function startTimer() {
  startTime = new Date();
  timerIndicator.textContent = "Time: 0m 00s";
  if (timerId) clearInterval(timerId);
  timerId = setInterval(() => {
    const now = new Date();
    const seconds = Math.floor((now - startTime) / 1000);
    timerIndicator.textContent = `Time: ${formatTime(seconds)}`;
  }, 1000);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

// بدء امتحان جديد
function startExam() {
  const count = parseInt(questionCountInput.value, 10) || 20;

  currentSet = pickQuestionSet(count, selectedMode);
  currentIndex = 0;
  answers = {};
  checked = {};

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");

  startTimer();
  renderQuestion();
}

// إظهار شاشة النتيجة
function showResultScreen() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  stopTimer();
  calculateResult();
}

// الأحداث
startBtn.addEventListener("click", () => {
  startExam();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

checkBtn.addEventListener("click", () => {
  const q = currentSet[currentIndex];
  if (!q) return;
  checked[q.id] = true;
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < currentSet.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

finishBtn.addEventListener("click", () => {
  showResultScreen();
});

retrySameBtn.addEventListener("click", () => {
  currentIndex = 0;
  answers = {};
  checked = {};
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  startTimer();
  renderQuestion();
});

newExamBtn.addEventListener("click", () => {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});

// شاشة البداية مفعلة من الأول
startScreen.classList.add("active");

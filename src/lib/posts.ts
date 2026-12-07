/**
 * Blog content.
 *
 * Kept as typed data rather than MDX on purpose. MDX would add a toolchain,
 * a bundle, and a build step for what is currently a handful of articles,
 * and the brief was that this site should be fast. Move to MDX when
 * somebody other than a developer needs to publish.
 *
 * Every article answers a question a Ghanaian church actually has. None of
 * them is a thinly disguised advertisement, because a page that pretends to
 * be advice and turns out to be a pitch loses the reader for good.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  /*
    A pull quote. With `by`, it is somebody's real words, given with their
    permission, and the attribution is shown. Never invent one: a quote
    from a pastor who did not say it is a fabricated record.
  */
  | { type: "quote"; text: string; by?: string; role?: string }
  /*
    A table, for anything a reader compares across rows: costs, features,
    what each record holds. Assistants lift tables almost verbatim, so a
    figure belongs in one when it is the answer.
  */
  | {
      type: "table";
      caption: string;
      head: string[];
      rows: string[][];
      /** Where the figures came from, or what they assume. */
      note?: string;
    }
  /*
    A real screenshot of the product from public/screens, captured by
    scripts/demo-screens.mjs from a demonstration society. Never a mock up.
  */
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }
  /*
    A horizontal bar chart, drawn in plain HTML so it works without
    JavaScript and reads to a screen reader as the table it is. Only for
    figures that have a source in this post or in src/lib/stats.ts.
  */
  | {
      type: "chart";
      title: string;
      /** Shown after each value, for example "%" or " societies". */
      unit?: string;
      rows: { label: string; value: number }[];
      source?: string;
    }
  /*
    Questions people actually type into a search engine, with the answer in
    the first sentence. Rendered as a visible FAQ at the end of the post and
    emitted as FAQPage structured data from the same array, so the two can
    never drift apart. The wording of the questions comes from real searches
    and "people also ask" boxes, never from imagination: an invented
    question matches nothing.
  */
  | { type: "faq"; items: { q: string; a: string }[] }
  /*
    Where the numbers came from. A figure with a source is a fact; a figure
    without one is a claim, and a reader deciding whether to trust a page
    about their church's money can tell the difference.
  */
  | { type: "sources"; items: { label: string; url: string }[] };

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  /** ISO, for the machine-readable date and for sorting. */
  published: string;
  /** ISO, when substantively revised. Search engines reward a real date. */
  updated?: string;
  excerpt: string;
  /*
    The question in the title, answered in two or three sentences. It is
    the post's opening paragraph, in the writer's own voice with no label,
    and is given to search engines as the article's abstract. It is the
    part an assistant quotes, so it has to stand alone: no "as we will
    see", no pitch.
  */
  answer: string;
  /** Who wrote it. Defaults to the founder. */
  author?: keyof typeof AUTHORS;
  body: Block[];
};

/*
  Named people, because an article signed by a company is an article
  nobody stands behind. Only facts that are true and checkable go in a bio.
*/
export const AUTHORS = {
  founder: {
    name: "Emmanuel Akyeam",
    role: "Founder of Fold",
    bio: "Emmanuel builds Fold, church management software made in Ghana by Manuel Technologies, and works directly with the churches that use it on their registers, giving and statistical returns.",
    url: "/about",
  },
} as const;

export const POSTS: Post[] = [
  {
    slug: "how-to-count-church-offering",
    title: "How to count the church offering: a simple procedure and count sheet",
    category: "Church finance",
    date: "December 2026",
    published: "2026-12-07",
    excerpt:
      "Two unrelated counters, a count sheet signed by both, and the money locked away until it is banked. Here is a counting procedure a Ghanaian church can start this Sunday, with a count sheet in cedis.",
    answer:
      "Count the church offering with at least two people who are not related, in a closed room, straight after the service, and never let one person handle the money alone from the moment it is collected until it reaches the bank. Each counter counts separately by denomination, the two totals must agree before anybody writes the final figure, and both sign the count sheet. The cash then goes into a locked safe or bag, is banked on the next working day, and the treasurer checks the bank deposit against the signed sheet.",
    body: [
      {
        type: "p",
        text: "In many churches the offering is counted by whoever is free after service, often the same faithful steward every week, at a table in the vestry with the door open. Nobody doubts that steward. That is exactly the problem: when money goes missing in a system that relies on trust, the person everybody trusted is the one under suspicion, and there is no paper to clear them.",
      },
      {
        type: "p",
        text: "A counting procedure is not an accusation. It protects the counters as much as the church. Here is one that a church of any size can run with two people, a pen and a printed sheet.",
      },
      { type: "h2", text: "Who should count the offering" },
      {
        type: "list",
        items: [
          "At least two people, every time. Never one person alone, not even for a minute while the other goes to fetch rubber bands.",
          "People who are not related and do not live in the same house. A husband and wife are one counter, not two.",
          "A rota, so the same pair does not count every Sunday. Four or six counters taking turns is enough for most churches.",
          "Appointed by the leaders' meeting or church council and written down, so everybody knows who is allowed in the counting room.",
          "Not the treasurer. The treasurer checks the count against the bank, and cannot check their own work. Many churches also keep the pastor out of the counting room, for the pastor's own protection.",
        ],
      },
      { type: "h2", text: "The procedure, from the plate to the bank" },
      {
        type: "steps",
        items: [
          "The ushers bring the offering bowls or bags straight to the counting room together. Two ushers carry it, so it is never in one person's hands.",
          "The counters close the door. Nobody else comes in until the count is finished and signed.",
          "Separate the money by type before counting: general offering, tithe envelopes, and anything given for a named fund such as building, welfare or harvest. Keep each pile apart from start to finish.",
          "Sort the notes and coins by denomination. Turn all the notes the same way up; it makes counting faster and torn or doubtful notes easier to spot.",
          "The first counter counts each denomination and writes the figures on the count sheet. The second counter then counts the same money again without looking at the first counter's figures.",
          "Compare. If the two totals agree, write the final figure. If they do not, count that denomination again together until they do. Never split the difference.",
          "Record each tithe envelope by name and amount on a separate list before the envelopes are thrown away, so every member's tithe can be credited to them.",
          "Both counters sign and date the sheet. Any correction is crossed through, not overwritten, and initialled by both.",
          "Put the cash, the signed sheet and the tithe list into a bag, seal it, and lock it in the church safe. Two people take it to the bank on the next working day.",
          "The treasurer compares the bank deposit slip with the signed count sheet. If they differ by even one cedi, the treasurer asks why before the figure goes into the books.",
        ],
      },
      { type: "h2", text: "A count sheet in cedis" },
      {
        type: "p",
        text: "Print one for every service and every fund. The columns are the same for any church; the numbers below are an example of a general offering from one Sunday service.",
      },
      {
        type: "table",
        caption: "Offering count sheet: general offering, first service",
        head: ["Denomination", "Number", "Amount (GHS)"],
        rows: [
          ["GHS 200 note", "2", "400.00"],
          ["GHS 100 note", "3", "300.00"],
          ["GHS 50 note", "6", "300.00"],
          ["GHS 20 note", "18", "360.00"],
          ["GHS 10 note", "25", "250.00"],
          ["GHS 5 note", "34", "170.00"],
          ["GHS 2 notes and coins", "41", "82.00"],
          ["GHS 1 notes and coins", "57", "57.00"],
          ["50 pesewas", "23", "11.50"],
          ["20 pesewas", "30", "6.00"],
          ["10 pesewas", "12", "1.20"],
          ["Total", "", "1,937.70"],
        ],
        note: "Under the total, add: date, service, fund, first counter's total, second counter's total, both counters' names and signatures, and the name of whoever took it to the bank.",
      },
      {
        type: "p",
        text: "Keep the signed sheets in a file in date order for at least as long as the church keeps its accounts. When the auditors come, or the society asks why December's offering was lower than November's, the sheets are the answer.",
      },
      { type: "h2", text: "New notes and old notes on the same plate" },
      {
        type: "p",
        text: "From 1 December 2026 the Bank of Ghana has been issuing a new family of notes, the Heritage Series, in the same denominations from GHS 1 to GHS 200. The old notes remain legal tender with no deadline to exchange them, and coins have not changed. So for the next while the plate will hold both, and both count at face value.",
      },
      {
        type: "p",
        text: "A new design is also the moment a counterfeit is easiest to pass. The Bank of Ghana's advice is to look at the note against the light, feel for the raised print, and tilt it to see features that move or change colour. A note that fails gets set aside, written on the sheet as doubtful, and taken to the bank, rather than quietly put back into the pile.",
      },
      { type: "h2", text: "Mobile money and the count" },
      {
        type: "p",
        text: "More members now give by mobile money, and that money never reaches the plate. It still needs counting. Once a week, somebody other than the person who holds the church's MoMo phone should compare the wallet's statement with what was announced and recorded. A gift that arrives with no name, or a name nobody recognises, should be written down and asked about, not absorbed into the general offering without a record.",
      },
      { type: "h2", text: "When the figures do not agree" },
      {
        type: "p",
        text: "A small difference is nearly always a miscount: two notes stuck together, a coin on the floor, a bundle counted twice. Count again. If the count sheet and the bank slip differ, the treasurer asks the two counters and the bank together, and writes down the answer. What a church must never do is let the difference go unexplained because it is small. A procedure that tolerates a missing GHS 10 one week has no answer when GHS 500 goes missing the next.",
      },
      { type: "h2", text: "Putting the count in the books" },
      {
        type: "p",
        text: "The signed count sheet is the source. Everything written into the cash book or the church's software should match it, entered by the finance officer rather than by the counters, so the person who counted is not also the person who records.",
      },
      {
        type: "p",
        text: "In Fold, the finance officer [records the counted offering](/help/giving/record-a-contribution) under Giving, then Contributions: one Offering entry for the general offering, a separate entry for each fund, and each tithe against the member who gave it, so it appears on their giving record. A contribution is dated when it is saved, so record Sunday's count on Sunday, not on Wednesday. The note field is a good place for the service and the counters' names. Every contribution added, changed or deleted appears in the Activity log with the name of the person who did it, and giving can be seen only by the pastor, an administrator and the finance officer. Fold does not count cash; the two counters still do that.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the proper way to count church offering?",
            a: "At least two unrelated people count it together in a closed room straight after the service. Each counts separately by denomination, the totals must agree, both sign the count sheet, and the money is locked away until it is banked on the next working day.",
          },
          {
            q: "Who should count the offering at church?",
            a: "A rota of trusted members appointed by the church's leaders, working in pairs who are not related. The treasurer should not count, because the treasurer checks the count against the bank, and many churches also keep the pastor out of the counting room.",
          },
          {
            q: "Why should two people count the offering?",
            a: "So no single person is ever alone with the church's money, which protects the church against loss and protects the counters against suspicion. Two independent counts also catch the ordinary mistakes, like notes stuck together, that one count misses.",
          },
          {
            q: "What should be on an offering count sheet?",
            a: "The date, the service, the fund, the number and value of each note and coin, the total, both counters' totals, both counters' signatures, and who took the money to the bank. Keep a separate list of tithe envelopes by name and amount.",
          },
          {
            q: "What should a church do if the offering count does not match the bank deposit?",
            a: "Count again first, because most differences are miscounts. If the signed sheet and the bank slip still differ, the treasurer asks both counters and the bank and writes down the explanation before the figure goes into the books.",
          },
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Influence Magazine: What are appropriate procedures for counting an offering?", url: "https://influencemagazine.com/practice/faq--what-are-appropriate-procedures-for-counting-an-offering" },
          { label: "ResourceUMC: 8 best practices for handling church offering", url: "https://www.resourceumc.org/content/8-best-practices-for-handling-church-offering-pog" },
          { label: "Church of Scotland: Counting up and recording envelope giving", url: "https://churchofscotland.org.uk/about-us/stewardship-finance-and-trusts/giving-to-the-church/gift-aid/gift-aid-sections/counting-up-and-recording-envelope-giving" },
          { label: "Bank of Ghana: The Heritage Series banknotes", url: "https://www.bog.gov.gh/?p=57400" },
        ],
      },
    ],
  },
  {
    slug: "how-to-follow-up-first-time-visitors-church",
    title: "How to follow up first-time visitors at church, step by step",
    category: "Pastoral care",
    date: "December 2026",
    published: "2026-12-05",
    excerpt:
      "Most visitors decide whether to come back before the next Sunday. Here is a follow-up plan a church in Ghana can run with a visitors' card, a phone and one willing person, including the texts to send.",
    answer:
      "Follow up a first-time visitor the same day with a short, warm message, then call them within the week and invite them to something specific before the next Sunday. Take their name, phone number and how they heard about the church at the service itself, give one named person the job of following up, and keep a record of every visitor so nobody is welcomed twice or forgotten. After four to six weeks, a visitor who keeps coming should be invited to join a class or cell and be added to the register.",
    body: [
      {
        type: "p",
        text: "Every church in Ghana welcomes its visitors. The ushers point them to a seat, the pastor asks them to stand, the congregation sings Akwaaba. Then the service ends, everybody goes home, and in many churches nobody speaks to that visitor again until they happen to walk in a second time.",
      },
      {
        type: "p",
        text: "The welcome on Sunday is the easy part. Whether a visitor becomes a member is mostly decided in the six days after it, by whether anybody got in touch. This is a plan for those six days, simple enough for a church with one secretary and a phone.",
      },
      { type: "h2", text: "Before the service ends: take their details" },
      {
        type: "p",
        text: "You cannot follow up somebody whose number you do not have. Before the benediction, make sure every visitor has filled in a short card or been spoken to at the visitors' desk. Ask for four things and no more:",
      },
      {
        type: "list",
        items: [
          "Their name, as they would like to be called",
          "A phone number, and whether it is on WhatsApp",
          "How they heard about the church: a friend, a crusade, a funeral, a poster, online",
          "Whether they would like a visit or prayer about anything",
        ],
      },
      {
        type: "p",
        text: "Resist a long form. Every extra line is one more reason for a visitor to leave it blank, and the date of birth and house number can wait until they decide to join.",
      },
      { type: "h2", text: "The first week, day by day" },
      {
        type: "table",
        caption: "A follow-up plan for one visitor",
        head: ["When", "What", "Who"],
        rows: [
          ["Sunday, before evening", "A short text or WhatsApp thanking them for coming", "The pastor, or the follow-up leader in the pastor's name"],
          ["Monday to Wednesday", "A phone call of two or three minutes, or a voice note if they do not pick up", "One named person on the follow-up team"],
          ["Midweek", "An invitation to one specific thing: Bible study, a prayer meeting, a youth meeting", "The same person"],
          ["Saturday", "A reminder of the time of Sunday service", "The same person"],
          ["The second Sunday", "Somebody who called them greets them by name at the door", "The same person, or an usher who has been told"],
        ],
      },
      {
        type: "p",
        text: "The same person all the way through matters more than any message. A visitor who hears from four different people feels processed; a visitor who hears from one person feels known.",
      },
      { type: "h2", text: "What to say" },
      {
        type: "p",
        text: "Keep each message short, use their first name, and ask for nothing. Each of these fits in a single text message, so it costs one SMS.",
      },
      {
        type: "quote",
        text: "Akwaaba, Ama! Thank you for worshipping with us at Bethel Methodist today. We were glad to have you. If you need prayer or anything, reply here. Rev Mensah",
      },
      {
        type: "quote",
        text: "Hello Kofi, this is Esi from Bethel Methodist. Bible study is on Wednesday at 6:30pm at the chapel, and you are very welcome to join us.",
      },
      {
        type: "quote",
        text: "Good evening Ama. Service is at 8am tomorrow and we would love to see you again. If you want someone to meet you at the gate, just reply.",
      },
      {
        type: "p",
        text: "On the phone call, ask how they found the service and whether there is anything the church can pray about. Then listen. If they mention a need, a sick parent, a job search, a child starting school, write it down and make sure the pastor hears about it. That one detail, remembered the next Sunday, does more than any programme.",
      },
      { type: "h2", text: "WhatsApp or SMS?" },
      {
        type: "p",
        text: "Use whichever the visitor uses. WhatsApp allows a voice note, which feels personal in a way a typed message does not, and costs the church nothing beyond data. An SMS reaches every phone, including the many members who do not have data on a Sunday evening. Ask on the card whether the number is on WhatsApp, and send by text when it is not.",
      },
      {
        type: "p",
        text: "Do not add a visitor to the church's WhatsApp group without asking. Being dropped into a group of four hundred people after one visit is the quickest way to make somebody mute the church.",
      },
      { type: "h2", text: "Who should do it" },
      {
        type: "p",
        text: "In a small church the pastor can call every visitor personally, and should. A call from the pastor is the most welcome kind there is. Once there are more visitors than the pastor can call in a week, give the job to a small follow-up team, with each visitor assigned to one named member who lives nearby or is of a similar age.",
      },
      {
        type: "p",
        text: "Whoever does it, one person must own the list. A follow-up plan that belongs to everybody belongs to nobody, and the visitors from a busy harvest Sunday are exactly the ones who get missed.",
      },
      { type: "h2", text: "Keep a record of every visitor" },
      {
        type: "p",
        text: "A visitors' book on the table at the back is a start, but it cannot tell you who was called, who came back, or how many of last year's visitors are members now. Keep the visitor list where the follow-up team can see it, with the date of the visit and how they heard. That last column, kept for a year, tells you whether the crusade, the funeral, the radio programme or the members' own invitations actually bring people in.",
      },
      {
        type: "p",
        text: "In Fold, [visitors are a separate list from members](/help/members/transfers-and-visitors), under Visitors: name, phone, gender, date of visit and how they heard. When a visitor decides to join, Convert adds them to the register without retyping anything, and the statistical return counts both the visitors received in a period and how many of them have become members. Fold does not send visitors a message by itself. The texts above are sent by a person, which is the point of them.",
      },
      { type: "h2", text: "After four to six weeks" },
      {
        type: "p",
        text: "A visitor who has come back three or four times is no longer a visitor. Invite them to a class, a cell or a membership class, add them to the register, and hand them from the follow-up team to their class leader. Their pastoral care is now the class leader's job, and from here on a missed Sunday is noticed the way it is for any other member.",
      },
      {
        type: "p",
        text: "A visitor who did not come back after the first week is not a failure. Send one more message a month later, an invitation to something specific such as a harvest or a carol service, and then let them be. Some will come back at Christmas, and when they do, somebody will remember their name.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How do you follow up with first-time visitors at church?",
            a: "Send a short thank-you message the same day, call within the week, and invite them to one specific thing before the next Sunday. Take their name, phone number and how they heard about the church at the service, and give one named person the job of following each visitor up so nobody falls between people.",
          },
          {
            q: "How soon should a church follow up with visitors?",
            a: "The same day for the first message, and within two or three days for a phone call. Most church guides put the window at 24 to 48 hours, because a visitor is deciding whether to come back long before the next Sunday.",
          },
          {
            q: "What do you text a first-time church visitor?",
            a: "Thank them by their first name, say you were glad they came, and offer prayer or help without asking for anything. Keep it under 160 characters so it is one text message, and sign it with a real person's name, ideally the pastor's.",
          },
          {
            q: "Who should follow up with first-time guests?",
            a: "The pastor, where there are few enough visitors to call them all. Otherwise a small follow-up team, with each visitor assigned to one named member who stays with them from the first message to the second Sunday.",
          },
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Baptist Press: 7 steps to structure your guest follow up process", url: "https://www.baptistpress.com/resource-library/bptoolbox/7-steps-to-structure-your-guest-follow-up-process/" },
          { label: "ResourceUMC: Encourage guests to return with great follow-ups", url: "https://www.resourceumc.org/content/encourage-guests-to-return-with-great-follow-ups" },
          { label: "ChurchLeaders: 6 effective ways to follow up with first-time guests", url: "https://churchleaders.com/outreach-missions/outreach-missions-articles/165536-tim-peters-follow-up-with-first-time-guests.html" },
        ],
      },
    ],
  },
  {
    slug: "how-to-prepare-your-statistical-return",
    title: "How to prepare a church statistical return, step by step",
    category: "Running the church",
    date: "September 2026",
    published: "2026-09-17",
    updated: "2026-10-21",
    excerpt:
      "What the quarterly return asks for, where each figure comes from, and the checklist that turns an evening of reconciling three books into an hour. Written for the society secretary who has to produce it.",
    answer:
      "A church statistical return reports five things for the quarter: membership by class, average attendance per service, baptisms, confirmations, marriages and deaths, transfers in and out, and income including mobile money. The first four come from the register and the fifth from the offering book, so the work is agreeing those records, not the arithmetic. Count only active members, average attendance over the services actually held, and agree the income total, mobile money included, with the treasurer before writing it down.",
    body: [
      {
        type: "p",
        text: "The Methodist Church Ghana alone has 4,934 societies in 337 circuits, and each society sends its circuit a statistical return every quarter. Add the Presbyterian congregations reporting to districts, the Pentecostal assemblies reporting to district offices, and the Anglican parishes reporting to dioceses, and the return is one of the most widely produced documents in Ghanaian church life. It is also one of the least documented: search for how to prepare one and you find denominational history, not instructions.",
      },
      {
        type: "p",
        text: "The exact form differs by denomination, but the numbers underneath are the same five kinds everywhere, whether you are a [Methodist society](/for/methodist-churches), a [Presbyterian congregation](/for/presbyterian-churches) or a [Pentecostal assembly](/for/pentecostal-churches). Once you know where each lives, any form is a matter of copying across. If your circuit accepts a plain summary, there is a [free one page return template](/tools/statistical-return-template) to print.",
      },
      { type: "h2", text: "The five things every return asks for" },
      {
        type: "list",
        items: [
          "Membership at the end of the period, usually by class, society or group, and often split by men, women and children.",
          "Attendance across the period, as a total or an average per service, with the number of services held.",
          "Vital events: baptisms, confirmations, marriages and deaths, each a count and often a list of names.",
          "Movement: members received, transferred in, transferred out, and lapsed.",
          "Income: tithes, offerings and named funds for the period, in cedis.",
        ],
      },
      {
        type: "p",
        text: "The first four come from the register; the fifth from the offering book. That split is why the return takes an evening: two sources, kept by two people, reconciled by a third.",
      },
      {
        type: "table",
        caption: "Where each figure on the return comes from",
        head: ["Figure", "Where it comes from", "Who usually holds it", "The common mistake"],
        rows: [
          ["Membership by class", "The register, active names only", "Society secretary", "Counting every name in the book rather than active members"],
          ["Attendance", "Every Sunday's count and the number of services held", "Class leaders", "Averaging over the calendar rather than services held"],
          ["Baptisms, confirmations, marriages, deaths", "Dated entries, checked against the minister's diary", "Secretary and minister", "Events kept only as notes in the diary"],
          ["Transfers in and out", "The register, marked at both churches", "Secretary", "One end forgets to record it"],
          ["Income", "The offering book or the treasurer's ledger", "Treasurer", "Mobile money left out because it never touched the bowl"],
        ],
      },
      { type: "h2", text: "Where each figure comes from" },
      { type: "h3", text: "Membership by class" },
      {
        type: "p",
        text: "This is the count of active members on the last day of the quarter, not the number of names in the book. A book accumulates names for years; a return wants the people who are members now. If your register does not mark active against lapsed, that is the first job, because every quarter after inherits it. There is a [guide to keeping the register](/blog/church-record-keeping-guide-ghana) if yours needs that work. Count by class, then add the classes. If the total disagrees with the count of active names, somebody is in two classes or none.",
      },
      { type: "h3", text: "Attendance" },
      {
        type: "p",
        text: "Most returns want an average per Sunday, so you need every Sunday's count and the number of Sundays. A head count of men and women is enough. The common mistake, and [why Fold averages against services held](/help/reports/attendance-averages), is averaging over the calendar rather than over services actually held: a quarter with a funeral week and a harvest Sunday might have eleven services, and dividing by thirteen understates the church by fifteen percent.",
      },
      { type: "h3", text: "Baptisms, confirmations, marriages, deaths" },
      {
        type: "p",
        text: "Dated events, so the only question is whether the date falls inside the quarter. Keep them in one place with a date each and the return is a count of rows between two dates. Churches that keep them as notes in the minister's diary spend longest here.",
      },
      { type: "h3", text: "Transfers" },
      {
        type: "p",
        text: "A transfer is a member moving between congregations of the same denomination, and both ends should record it: a transfer out at the sending church, a transfer in at the receiving one. Across a circuit the totals should balance. They rarely do, because one end forgets, which is precisely why the circuit asks.",
      },
      { type: "h3", text: "Income, including the money that never touched the bowl" },
      {
        type: "p",
        text: "Tithes and offerings for the period, from the offering book or the treasurer's ledger. The figure most often wrong is mobile money. Ghanaians moved GHS 4.54 trillion through mobile money in 2025, up 50.8 percent on the year, across 26.7 million active accounts, and a growing share of church giving arrives that way. It lands on a handset, not in a bowl, so it is frequently absent from the offering book and therefore from the return. [Setting up mobile money giving properly](/blog/how-to-set-up-mobile-money-giving-for-your-church) is what fixes that.",
      },
      { type: "h2", text: "The evening before, in six steps" },
      {
        type: "steps",
        items: [
          "Mark the register: every name active, lapsed, transferred out or deceased. Once done properly, this is five minutes a quarter.",
          "Gather every Sunday's count and the number of services held. A missing Sunday is a question for the class leader, not a guess.",
          "List the quarter's baptisms, confirmations, marriages and deaths with dates, and check the minister's diary against your list.",
          "List transfers in and out, and confirm each transfer out has been received somewhere.",
          "Get income from the treasurer, including mobile money, and agree the total with them before writing it down.",
          "Fill the form, add the classes, and check the total equals the count of active names. If not, stop and find out why.",
        ],
      },
      { type: "h2", text: "Why it takes an evening, and how to make it an hour" },
      {
        type: "p",
        text: "The evening goes on reconciling. The membership book, the class registers and the offering book are three records of one church kept by three people, and every quarter somebody makes them agree. The arithmetic is trivial; the work is finding the [class leader](/glossary/class-leader) with the missing Sunday. A [printable attendance sheet](/tools/attendance-sheet) per class is the cheapest fix; software that adds them up is the second.",
      },
      {
        type: "p",
        text: "The fix is one record rather than three, so that marking a member transferred out removes her from the class count at the same moment, and recording an offering puts it in the quarter's total at the same moment. A spreadsheet does part of this if one person keeps it. Software built for churches does the rest and [produces the return as a page to print](/help/reports/statistical-return).",
      },
      {
        type: "image",
        src: "/screens/reports.webp",
        alt: "The statistical return in Fold for a chosen period: membership by sex, attendance averaged per service, vital records and outreach, with a print or save as PDF button.",
        caption: "The statistical return, for any period, produced from what was recorded. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      {
        type: "quote",
        text: "If your return took more than an hour this quarter, the time went into reconciling records that should have been one record. That is worth fixing once rather than paying for every quarter.",
      },
      {
        type: "faq",
        items: [
          { q: "What is a church statistical return?", a: "A periodic report, usually quarterly, from a congregation to the level above it: circuit, district, presbytery or diocese. It states membership, attendance, baptisms, marriages, deaths, transfers and income for the period so the denomination can see the state of each church." },
          { q: "Who prepares the statistical return?", a: "Usually the society or church secretary, with attendance from the class leaders and income from the treasurer. The minister signs it before it goes up." },
          { q: "How often is it submitted?", a: "Quarterly in most Ghanaian denominations, including the Methodist Church Ghana, with an annual summary at conference or synod. Some districts also ask for a monthly attendance figure." },
          { q: "Does mobile money giving count?", a: "Yes. Tithes and offerings received by MTN MoMo, Telecel Cash or AirtelTigo Money are income for the period exactly as cash is. They are often left out because they never pass through the offering book." },
          { q: "Can software produce the return automatically?", a: "Yes, if the register, attendance and giving are kept in it. Church management software built for Ghanaian denominations, including Fold, produces the return for any period from records already entered." },
        ],
      },
      {
        type: "sources",
        items: [
          { label: "The Methodist Church Ghana, Northern Accra Diocese: the church in figures, dioceses, circuits and societies", url: "https://www.mcgnad.org/" },
          { label: "Bank of Ghana via MyJoyOnline, mobile money transaction values grew 50.8% to GHS 4.54 trillion in 2025", url: "https://www.myjoyonline.com/total-mobile-money-transaction-values-grew-by-50-8-to-gh%C2%A24-54trn-in-2025/" },
        ],
      },
    ],
  },
  {
    slug: "church-record-keeping-guide-ghana",
    title: "Keeping the church register: a guide for church secretaries",
    category: "Running the church",
    date: "September 2026",
    published: "2026-09-17",
    updated: "2026-10-21",
    excerpt:
      "What to record for each member, how to keep a register that survives a change of secretary, what the Data Protection Act asks of a church, and when a book, a spreadsheet or software is the right tool.",
    answer:
      "A church register needs six fields filled in for every member: full name, a phone number they answer, date of birth, class or group, status (active, lapsed, transferred out or deceased) and the date they joined or were baptised. Status matters most, because the return counts members now, not every name ever written down, so change a status when something happens and never delete a name. Under Ghana's Data Protection Act, 2012 (Act 843) a church keeping a register is a data controller, so collect only what you need, keep it where only the right people can reach it, and be able to show or delete a member's record on request.",
    body: [
      {
        type: "p",
        text: "Ghana's 2021 census counted 71.3 percent of the country as Christian, roughly 22 million people, and nearly every one of them is on a register somewhere: a book in a vestry, a spreadsheet on a secretary's laptop, or a system somebody set up and left. The register is the church's memory. The return, the birthday list, the count of who has stopped coming and the letter of transfer all come out of it, and every one of those is only as good as the register underneath. This is how to keep one properly, written for the person who has just been handed it.",
      },
      {
        type: "chart",
        title: "Christians in Ghana by tradition, as a share of the whole population (2021 census)",
        unit: "%",
        rows: [
          { label: "Pentecostal or charismatic", value: 31.6 },
          { label: "Other Protestant, including Methodist, Presbyterian and Anglican", value: 17.4 },
          { label: "Other Christian", value: 12.3 },
          { label: "Catholic", value: 10.0 },
        ],
        source: "Ghana Statistical Service, 2021 Population and Housing Census, General Report Volume 3C. Together these make the 71.3 percent who are Christian.",
      },
      { type: "h2", text: "Six fields, always filled in" },
      {
        type: "p",
        text: "A register with twelve fields half filled is worse than one with six always filled, because a blank you cannot trust poisons the fields around it. These six earn their place:",
      },
      {
        type: "list",
        items: [
          "Full name as they would write it, family name last, so the register sorts and searches.",
          "A phone number they actually answer, in full: 024 400 0000, not the last six digits somebody remembers. With 26.7 million active mobile money accounts in Ghana, a phone number is also how most members will give.",
          "Date of birth, or at least month and day. This is what makes a birthday text possible, and a birthday text from the church is worth more than it costs.",
          "Class, fellowship, cell or society, in [your denomination's own word](/help/members/member-types-and-classes). Membership is counted by group on every return.",
          "Status: active, lapsed, transferred out or deceased. The most important field, and the one most registers lack.",
          "The date they joined, were received or were baptised. Membership is usually defined by one of these, and a dispute is settled by it.",
        ],
      },
      {
        type: "table",
        caption: "The six fields and what each one makes possible",
        head: ["Field", "Write it as", "What it makes possible"],
        rows: [
          ["Full name", "As they would write it, family name last", "A register that sorts and searches"],
          ["Phone number", "In full, 024 400 0000", "Reaching the member, and mobile money giving"],
          ["Date of birth", "At least month and day", "A birthday text from the church"],
          ["Class or group", "In your denomination's own word", "Membership by group on every return"],
          ["Status", "Active, lapsed, transferred out or deceased", "A count of members now, not of every name"],
          ["Date joined or baptised", "A full date", "Settling who is a member"],
        ],
      },
      { type: "h2", text: "Why status matters most" },
      {
        type: "p",
        text: "A book accumulates names for years and never loses one. That is fine as a history and useless as a register, because the return wants the people who are members now. The difference between a book with 400 names and a church with 212 active members is the status field, and without it every quarter's count starts from scratch. Mark every name once, then change a status when something happens: a transfer letter goes out, a funeral is held, a class leader confirms somebody has not been seen for a year. Never delete a name. A member who lapses and returns should find her record waiting, baptism date and all.",
      },
      { type: "h2", text: "Transfers, in both directions" },
      {
        type: "p",
        text: "When a member moves within the denomination, the sending church issues a letter of transfer and marks the record transferred out; the receiving church marks a [transfer in](/help/members/transfers-and-visitors). Both should happen, and the circuit checks they balance. The commonest failure is a member attending her new church for a year while still counted at the old one.",
      },
      { type: "h2", text: "What the Data Protection Act asks of a church" },
      {
        type: "p",
        text: "Under the Data Protection Act, 2012 (Act 843), a church that keeps a register is a [data controller](/glossary/data-controller), and religious belief is special personal data. [What that means for a church using Fold](/help/account/data-protection-act) is written up separately; three consequences follow for any church, none onerous:",
      },
      {
        type: "list",
        items: [
          "Collect what you need and say why. A member who gave her number for the register should not find it on a fundraising list she never agreed to.",
          "Keep it where only the right people can reach it. A register on a laptop with no password, or forwarded round a WhatsApp group, is exactly what the Act is about.",
          "Show it or delete it on request. A member who leaves can ask what you hold and ask you to remove it, and you should be able to do both.",
        ],
      },
      {
        type: "p",
        text: "The Data Protection Commission expects organisations holding personal data to register with it. Whether your church has is worth raising at the next council meeting.",
      },
      { type: "h2", text: "Book, spreadsheet or software" },
      {
        type: "p",
        text: "A book is cheap, needs no electricity and everyone understands it. Only one person can use it at a time, it cannot be counted without reading every page, and one fire ends the church's memory. If yours is a book, keep a second copy elsewhere and update it quarterly.",
      },
      {
        type: "p",
        text: "A spreadsheet is searchable, countable and free, and works while one person keeps it. It stops working the first time it is emailed and two copies exist. Keep it in Google Sheets rather than on one laptop, and give the pastor access.",
      },
      {
        type: "p",
        text: "Software gives several people one record, counts itself, and produces the return and the birthday list without anyone compiling them, for a quarterly subscription and an evening moving the register across. Choose one that [reads your spreadsheet in](/help/members/import-from-excel), [lets you export it out](/help/members/export-your-members), and understands your denomination rather than treating a society as a small group.",
      },
      {
        type: "table",
        caption: "Book, spreadsheet or software for the church register",
        head: ["", "Book", "Spreadsheet", "Software"],
        rows: [
          ["Cost", "Cheap", "Free", "A quarterly subscription"],
          ["Who can use it", "One person at a time", "One person, until it is emailed and two copies exist", "Several people, one record"],
          ["Counting for the return", "Read every page", "Searchable and countable", "Counts itself and produces the return"],
          ["Main risk", "One fire ends the church's memory", "Two copies that disagree", "Choosing one you cannot export from"],
          ["Do this", "Keep a second copy elsewhere, updated quarterly", "Keep it in Google Sheets and give the pastor access", "Choose one that imports your spreadsheet and exports it back"],
        ],
      },
      {
        type: "image",
        src: "/screens/members.webp",
        alt: "The members register in Fold, each member with their class, membership category and phone number, searchable.",
        caption: "A register in software, with each member's class and category in the church's own words. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      { type: "h2", text: "Moving from a book" },
      {
        type: "steps",
        items: [
          "Do not type the whole book. Start with last Sunday's congregation, then the Sunday before. Active members first; the rest over a month. There is a [longer piece on moving from a book](/blog/moving-your-register-from-a-book).",
          "Decide the six fields before you start. Adding a column halfway means going back over every row.",
          "Set a status for every name as you go. This is the one chance to do it cleanly.",
          "Give each class leader their own list to check. They know who has moved and who has died.",
          "Keep the book. A baptism date from 1987 is still a baptism date.",
        ],
      },
      {
        type: "faq",
        items: [
          { q: "What should a church membership register contain?", a: "At minimum: full name, phone number, date of birth, the class or group, status (active, lapsed, transferred or deceased), and the date they joined or were baptised. Address and next of kin are useful if the church keeps them current." },
          { q: "How do you keep church records safe?", a: "Keep a second copy away from the church building, limit access to the pastor, the secretary and named officers, and never forward the whole register through a messaging group. Digital records need a password and a backup on a different device." },
          { q: "Does the Data Protection Act apply to churches in Ghana?", a: "Yes. A church keeping a register is a data controller under Act 843, and religious belief is special personal data. Collect only what you need, keep it secure, and be able to show or delete a member's record on request." },
          { q: "Spreadsheet or software for church members?", a: "A spreadsheet works while one person keeps it. Software makes sense once several people record attendance, giving and members, because it keeps one record and produces the return without compiling. Choose one that imports your spreadsheet and exports it back." },
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Ghana Statistical Service, 2021 Population and Housing Census, religious affiliation", url: "https://census2021.statsghana.gov.gh/" },
          { label: "Ghana Statistical Service, 2021 Population and Housing Census, General Report Volume 3C, Christian traditions as a share of the population, via Wikipedia", url: "https://en.wikipedia.org/wiki/Religion_in_Ghana" },
          { label: "Bank of Ghana via MyJoyOnline, active mobile money accounts reached 26.7 million in 2025", url: "https://www.myjoyonline.com/total-mobile-money-transaction-values-grew-by-50-8-to-gh%C2%A24-54trn-in-2025/" },
          { label: "Data Protection Act, 2012 (Act 843), full text as published by the National Communications Authority", url: "https://nca.org.gh/wp-content/uploads/2020/09/Data-Protection-Act-2012.pdf" },
        ],
      },
    ],
  },
  {
    slug: "how-to-set-up-mobile-money-giving-for-your-church",
    title: "How to set up mobile money giving for your church",
    category: "Giving",
    date: "September 2026",
    published: "2026-09-17",
    updated: "2026-10-21",
    excerpt:
      "A MoMo number on the projector is where most churches start and where the problems begin. The three ways to take mobile money giving, what each costs, what your members will actually see on their phones, and how the money reaches the church.",
    answer:
      "A church in Ghana can take mobile money giving in three proper ways: a merchant account registered to the church with MTN, Telecel or AirtelTigo, a payment processor such as Paystack or Hubtel that settles to the church's own mobile money or bank account, or church software with giving built in that records each gift against the member. A MoMo number on the projector works but puts church money in a personal wallet with no record of who gave. Paystack charges 1.95 percent on mobile money in Ghana, so a GHS 100 tithe reaches the church as GHS 98.05, and on MTN the member must type back a code sent by text before anything is paid.",
    body: [
      {
        type: "p",
        text: "Ghanaians moved GHS 4.54 trillion through mobile money in 2025, half again as much as the year before, across 26.7 million active accounts and nearly half a million agents. A church that does not take mobile money is asking a congregation that pays for everything else on a handset to bring cash for one thing. Most churches know this, and most started the same way: a MoMo number on the projector and a request from the pulpit. It works, in the sense that money arrives. It also arrives on somebody's phone with no record of who sent it or what it was for, and that is where the trouble starts.",
      },
      { type: "h2", text: "Why the number on the projector is a problem" },
      {
        type: "list",
        items: [
          "The money lands in a personal wallet, usually the treasurer's or the pastor's. Separating it from their own money is a weekly manual job and a trust problem waiting to happen.",
          "Nobody knows who gave. A transfer carries a name and a number, but matching thirty of them to the register on a Sunday evening does not get done, so the giving is recorded as anonymous or not at all.",
          "It is invisible to the return. Money that never passed through the offering book is money the quarterly return does not know about.",
          "It depends on one person and one phone.",
        ],
      },
      { type: "h2", text: "Three ways to do it properly" },
      { type: "h3", text: "A merchant mobile money account" },
      {
        type: "p",
        text: "MTN, Telecel and AirtelTigo each offer a merchant account registered to the church, separate from any personal wallet. Members pay to a short code, the money sits in an account the church controls, and a statement comes with it. This fixes the personal wallet problem and gives a record of every transaction. It does not tell you which member gave unless they add a reference, and it does not connect to your register. Setting one up needs the church's registration documents and a visit to the network.",
      },
      { type: "h3", text: "A payment processor" },
      {
        type: "p",
        text: "A [payment processor](/glossary/payment-processor) such as Paystack or Hubtel sits between the member and the church. The member pays through it, it takes a fee, and the balance settles to an account the church names, which can be a mobile money number or a bank account. Every payment carries a reference, so the church can tell who paid what. Paystack charges 1.95 percent on mobile money in Ghana, so a GHS 100 tithe reaches the church as GHS 98.05. Once the church's registration is verified, the processor handles all three networks, so a member on Telecel and one on MTN pay the same way.",
      },
      { type: "h3", text: "Church software with giving built in" },
      {
        type: "p",
        text: "[Church management software that includes giving](/features/digital-giving) does the processor step for you and connects each payment to the register: the gift is recorded against the member and the fund the moment it succeeds, and appears in the quarterly return without anybody copying it across. Underneath it is usually a processor, so the fee is the processor's fee. The question to ask any vendor is not what percentage they take but whether the money ever passes through their account at all. If it does, they are holding your church's tithes, which is a different relationship from selling you software.",
      },
      {
        type: "table",
        caption: "Four ways a church takes mobile money, compared",
        head: ["", "Number on the projector", "Merchant account", "Payment processor", "Church software with giving"],
        rows: [
          ["Where the money lands", "A personal wallet", "An account the church controls", "The church's mobile money or bank account", "The church's account, through a processor"],
          ["Who gave is known", "Only by matching transfers by hand", "Only if the member adds a reference", "Yes, every payment carries a reference", "Yes, recorded against the member and fund"],
          ["Connects to the register", "No", "No", "No", "Yes"],
          ["In the quarterly return", "Often missing", "After a monthly statement is copied in", "After its dashboard total is copied in", "Already, from the moment the gift succeeds"],
          ["Cost", "-", "-", "Paystack: 1.95 percent on mobile money", "The processor's fee underneath"],
        ],
        note: "Paystack's 1.95 percent is its published Ghana rate for mobile money, with no monthly fee on a standard account.",
      },
      { type: "h2", text: "What your members will actually see" },
      {
        type: "p",
        text: "Nobody explains this in advance. When a member pays through a processor on MTN, they do not get a prompt to approve. They get a text: Enter code 098055 to pay GHS 50.00 to <the merchant name>. Somebody has to type that code back, and until it goes in nothing has been paid. After a few minutes the attempt expires.",
      },
      {
        type: "p",
        text: "Two things follow. The person collecting needs somewhere to enter the code and needs to know to ask for it, or the payment sits unfinished while the member believes they have given. And the merchant name on that text is the processor account's registered name, not necessarily your church's. Whoever sets this up should tell you what that name will be, and a [thank you text from the church itself](/features/communication) a few minutes later does a great deal to close the gap.",
      },
      { type: "h2", text: "What to tell the congregation" },
      {
        type: "steps",
        items: [
          "Say it from the pulpit once, properly: which method, what the text message will say, and that a thank you will follow from the church.",
          "Keep cash exactly as it was. [Recording a cash gift](/help/giving/record-a-contribution) is one form, and treating cash as the awkward option loses the people who give most.",
          "Name what the money is for when you ask. A member paying tithe wants it recorded as tithe.",
          "Put it on the notice board and in the bulletin, because half the congregation was talking during the announcement.",
          "Acknowledge it. Money that arrives on a handset and is never thanked is money that stops arriving.",
        ],
      },
      { type: "h2", text: "Reconciling it with the books" },
      {
        type: "p",
        text: "Whichever method you use, the treasurer needs the mobile money total beside the cash total or the return is wrong. With a merchant account that means downloading a statement monthly. With a processor it means the same from its dashboard. With software it means nothing, because the gift was recorded when it succeeded. That difference is the whole argument for the third option, and it is worth more than the fee. [What mobile money actually costs a church](/blog/what-mobile-money-costs-a-church) goes through the fees line by line.",
      },
      {
        type: "image",
        src: "/screens/giving.webp",
        alt: "The giving page in Fold: tithes and offerings by member, cash and mobile money side by side, each with its date and reference.",
        caption: "Cash counted on Sunday and mobile money through the week, in one ledger. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      {
        type: "faq",
        items: [
          { q: "How do churches in Ghana collect tithes by mobile money?", a: "Three ways: a personal or merchant MoMo number members transfer to, a payment processor such as Paystack or Hubtel that settles to the church's account, or church software with giving built in that records each gift against the member. Most start with a number on the projector and move on when reconciling it becomes a burden." },
          { q: "What does Paystack charge for mobile money in Ghana?", a: "1.95 percent per mobile money transaction, so a GHS 100 gift settles as GHS 98.05. There is no monthly fee on a standard account." },
          { q: "Does the member get a prompt to approve the payment?", a: "On MTN in Ghana, usually not. The member receives a text containing a code, and the code has to be entered to complete the payment. Nothing is paid until it is, and the attempt expires after a few minutes." },
          { q: "Can a church use its own MoMo number for offerings?", a: "Yes, and many do, but a personal wallet mixes church money with somebody's own, records nobody, and is invisible to the offering book. A merchant account is the minimum improvement; a processor or church software adds the record of who gave what." },
        ],
      },
      {
        type: "sources",
        items: [
          { label: "Bank of Ghana via MyJoyOnline, mobile money transaction values, active accounts and agents, 2025", url: "https://www.myjoyonline.com/total-mobile-money-transaction-values-grew-by-50-8-to-gh%C2%A24-54trn-in-2025/" },
          { label: "Paystack, transaction pricing for Ghana", url: "https://paystack.com/gh/pricing" },
          { label: "Graphic Online, offertory and tithe go digital as churches introduce e-payments", url: "https://www.graphic.com.gh/news/general-news/offertory-tithe-go-digital-as-churches-introduce-e-payments.html" },
        ],
      },
    ],
  },
  {
    slug: "church-management-software-in-ghana",
    title: "Best church management software in Ghana (2026)",
    category: "Choosing software",
    date: "September 2026",
    published: "2026-09-07",
    updated: "2026-10-21",
    excerpt:
      "Every guide to this is written by one of the vendors, including this one. So here is the version that names what each product is genuinely good at, including the ones that beat us.",
    answer:
      "The best church management software in Ghana depends on the job: Shepherd for WhatsApp check-in and a published cedi price, Asoriba for a branded member app and several branches, ChurchCast for a branded app with sermons, DaChurchMan or Msoft for payroll, HR and accounting, and Fold for denominational structure and the statistical return. Judge any of them on four things before features: whether cash is treated as normal, whether it fits how your church is organised, whether it works on a phone on a weak signal, and whether you can pay in cedis without a card. Then ask how you would get your data out again.",
    body: [
      {
        type: "p",
        text: "Search for church management software in Ghana and you will find guides written by the companies selling it. This one is no different, we make Fold, and you should read it knowing that. What we can do is write the version that would survive you checking it, which means naming what our competitors are better at.",
      },
      { type: "h2", text: "What actually matters here" },
      {
        type: "p",
        text: "Before the products, the criteria. Most lists judge on feature counts, which tells you very little, and [our own feature list](/features) is no exception to that. Four things decide whether church software survives its first year in Ghana:",
      },
      {
        type: "list",
        items: [
          "Does it treat cash as normal? Most giving here is cash. Software that treats it as the awkward case was designed for somewhere else.",
          "Does it fit how your church is organised? A society in a circuit is not the same shape as an independent assembly, and neither is a small group.",
          "Does it work on a phone on a weak signal? The person recording a service is standing at the back of it holding a handset.",
          "Can you pay for it, in cedis, without a card?",
        ],
      },
      {
        type: "p",
        text: "A fifth one nobody lists: can you get your data out again. Software that makes leaving difficult is relying on something other than being good.",
      },
      { type: "h2", text: "Shepherd" },
      {
        type: "p",
        text: "The strongest local product, and the one we watch most closely. WhatsApp check-in is genuinely clever, because WhatsApp is where Ghanaian churches already talk. They support mobile money, they price in cedis from GHS 99 with a free tier up to 50 members, and their youth tracking follows Ghana's education stages, which nobody else models.",
      },
      {
        type: "p",
        text: "Choose Shepherd if WhatsApp is how your church communicates, or if you want to see a price before you speak to anyone. What it does not do is denominational structure: no circuit, no society, no Bible class, no [quarterly return](/help/reports/statistical-return). Our own prices are [on the pricing page](/pricing), in cedis.",
      },
      { type: "h2", text: "Asoriba" },
      {
        type: "p",
        text: "The most established, running since 2016 with over a thousand churches and genuine international press. Branch management is a first class part of the product rather than a roadmap item, and members get a branded app.",
      },
      {
        type: "p",
        text: "Choose Asoriba if you want an app in your members' hands and you are running several branches today. Pricing is behind a page rather than on the homepage, so budget for a conversation.",
      },
      { type: "h2", text: "ChurchCast" },
      {
        type: "p",
        text: "Ghanaian, built around custom branded apps with sermons, devotionals and a feed, plus multi campus support. They publish their giving fees plainly, mobile money at 1.7 per cent and cards at 2.15 per cent, which more vendors should do.",
      },
      {
        type: "p",
        text: "Choose ChurchCast if a branded app is the point of the exercise. Treat the engagement percentages on their homepage the way you would treat any unfalsifiable number.",
      },
      { type: "h2", text: "DaChurchMan and Msoft" },
      {
        type: "p",
        text: "Both go wide: payroll, HR, asset registers, full accounting, church stores. DaChurchMan runs thirteen modules and Msoft seventeen, across Ghana, Nigeria and Kenya.",
      },
      {
        type: "p",
        text: "Choose either if you need the church office run as a business as well as a congregation. Neither publishes a price, so both mean a demo and a negotiation, which suits a large organisation and frustrates a small one.",
      },
      { type: "h2", text: "The international products" },
      {
        type: "p",
        text: "Planning Center, Breeze, ChurchTrac and Tithe.ly are mature and well built, and it is worth being fair about them rather than using them as a strawman. ChurchTrac from USD 29 a month is genuinely cheap and puts every feature on every tier. Breeze is unusually easy to teach to volunteers.",
      },
      {
        type: "p",
        text: "The catch is real though. They assume card giving, they bill in dollars, they assume a connection that does not drop, and they model one independent congregation. A church here typically buys one, uses a tenth of it, and keeps the book anyway.",
      },
      { type: "h2", text: "Fold" },
      {
        type: "p",
        text: "Ours. Built around denominational structure: societies, circuits, Bible classes, catechumens, class leaders, and the statistical return that assembles itself from what your team recorded through the quarter. Cash is the default and mobile money sits beside it. Thirty days free with no card, and the whole product rather than a limited tier.",
      },
      {
        type: "p",
        text: "What we do not have, plainly: no member facing app, no payroll or accounting, and no automatic WhatsApp messages yet. Meeting reminders go to members by text, with a button that posts the same reminder into a WhatsApp group. Branches go to any depth, headquarters over regions over districts over assemblies, and leaders above see the figures of every church beneath them, read only, while each church keeps its own register. If anything we lack is the reason you are looking, one of the products above is a better answer than ours, and we would rather tell you now than after you have moved four hundred members across.",
      },
      {
        type: "quote",
        text: "If your church files a return to a circuit, a presbytery, a diocese or a district, you are the church nobody else in this list is building for.",
      },
      { type: "h2", text: "Side by side" },
      {
        type: "p",
        text: "The same comparison in one place, using only what is said above. Prices and fees change, so check each with the vendor.",
      },
      {
        type: "table",
        caption: "Church management software used in Ghana, compared",
        head: ["Product", "Best for", "Published price", "What it does not do"],
        rows: [
          ["Shepherd", "WhatsApp check-in, mobile money, youth tracking by Ghana's education stages", "From GHS 99, free up to 50 members", "Denominational structure: no circuit, society, Bible class or quarterly return"],
          ["Asoriba", "A branded member app and several branches; running since 2016 with over a thousand churches", "Not on the homepage", "-"],
          ["ChurchCast", "Custom branded apps with sermons, devotionals and a feed; multi campus", "Giving fees published: mobile money 1.7 percent, cards 2.15 percent", "-"],
          ["DaChurchMan", "Running the office as a business: payroll, HR, assets, accounting; thirteen modules", "Not published", "-"],
          ["Msoft", "The same breadth, seventeen modules, across Ghana, Nigeria and Kenya", "Not published", "-"],
          ["Planning Center, Breeze, ChurchTrac, Tithe.ly", "Mature products; Breeze is easy to teach, ChurchTrac puts every feature on every tier", "ChurchTrac from USD 29 a month", "Assume card giving, dollar billing, a steady connection and one independent congregation"],
          ["Fold", "Societies, circuits, Bible classes, class leaders and the statistical return; cash first", "In cedis on the pricing page; 30 days free, no card", "No WhatsApp integration, no member facing app, no payroll or accounting"],
        ],
        note: "As described in this article. A dash means the article does not say.",
      },
      {
        type: "image",
        src: "/screens/reports.webp",
        alt: "The statistical return in Fold for a chosen period: membership by sex, attendance averaged per service, vital records and outreach, with a print or save as PDF button.",
        caption: "The statistical return in Fold, produced for any period from what was recorded. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      { type: "h2", text: "How to actually decide" },
      {
        type: "p",
        text: "Do not decide on a feature table, including this one or ours. Take the thing that costs your church the most time this quarter, whether that is the return, the register, chasing giving, or knowing who has stopped coming, and ask each vendor to show you that one job end to end. Then ask how you would get your data out. The answers to those two questions will separate the field faster than any list.",
      },
    ],
  },
  {
    slug: "statistical-return-without-a-spreadsheet",
    title: "How to produce your statistical return without a spreadsheet",
    category: "Church admin",
    date: "September 2026",
    published: "2026-09-05",
    updated: "2026-10-21",
    excerpt:
      "Most societies rebuild the same return every quarter from a notebook, a cash book and someone's memory. Here is why it takes so long, and what has to change for it to take minutes instead.",
    answer:
      "To produce a statistical return without a spreadsheet, record each fact once, at the moment it happens, in one place that can be counted later: attendance on the Sunday, giving when it is counted, a baptism the week it happens. The return then becomes a question about a period rather than an evening of reconciling the register, the Sunday counts, the minister's notes and the cash book. Make sure average attendance is calculated against services actually held, not the number of Sundays in the period.",
    body: [
      {
        type: "p",
        text: "Ask a church secretary what the worst evening of the quarter is and you will usually get the same answer. The [step by step guide to preparing the return](/blog/how-to-prepare-your-statistical-return) is the practical companion to this piece. It is the one spent assembling the return: counting the register by hand, adding up the cash book, working out an average attendance from a column of Sunday figures, and chasing the class leaders who have not sent theirs in.",
      },
      {
        type: "p",
        text: "The work is not hard. It is that the same facts are recorded in four different places, by four different people, in four different formats, and nothing adds them up for you.",
      },
      { type: "h2", text: "Why it takes a whole evening" },
      {
        type: "p",
        text: "A return usually asks for four kinds of figure, and each one comes from somewhere else:",
      },
      {
        type: "list",
        items: [
          "Membership, from the register, which is a book or a spreadsheet that may not reflect who has actually left",
          "Attendance, from the Sunday counts, which have to be averaged across the period",
          "Vital records, baptisms and confirmations, often only in the minister's own notes",
          "Income, from the cash book, split by tithe, offering and anything raised for a project",
        ],
      },
      {
        type: "p",
        text: "None of those is difficult on its own. The evening disappears into reconciling them: deciding whether the person who transferred out in July still counts, finding the Sunday somebody forgot to write down, and adding a column of figures twice because the first total did not look right.",
      },
      { type: "h2", text: "The fix is not a better spreadsheet" },
      {
        type: "p",
        text: "The instinct is to build a smarter spreadsheet, and it does help for a while. But a spreadsheet still depends on somebody entering the same fact twice, once when it happens and again when the return is due, and that second entry is where the evening goes and where the mistakes creep in.",
      },
      {
        type: "p",
        text: "The change that actually matters is recording each fact once, at the moment it happens, in a form that can be counted later. Attendance recorded on the Sunday. Giving recorded when it is counted. A baptism recorded the week it happens rather than remembered in October.",
      },
      {
        type: "table",
        caption: "Each figure on the return, before and after",
        head: ["Figure", "Where it lives now", "Recorded once, when"],
        rows: [
          ["Membership", "A register that may not show who has left", "Somebody joins, transfers out or leaves"],
          ["Attendance", "A column of Sunday counts, averaged by hand", "On the Sunday"],
          ["Baptisms and confirmations", "Often only the minister's own notes", "The week it happens"],
          ["Income", "The cash book, split by tithe, offering and project", "When it is counted"],
        ],
      },
      { type: "h2", text: "What that looks like in practice" },
      {
        type: "p",
        text: "If the register, the attendance and the giving all live in the same place, the return stops being a task and becomes a question you ask: what were the figures between January and September? Membership by class, the average across the services you actually held, baptisms and confirmations in the period, and income split by type.",
      },
      {
        type: "image",
        src: "/screens/reports.webp",
        alt: "The statistical return in Fold for a chosen period: membership by sex, attendance averaged per service, vital records and outreach, with a print or save as PDF button.",
        caption: "A statistical return asked for a chosen period and produced from what was recorded. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      {
        type: "p",
        text: "One thing worth insisting on: the average should be calculated against services actually held, not against the number of Sundays in the period. A church that did not meet on two Sundays has a different average from one that did, and a system that divides by the calendar quietly understates every church that lost a week to a funeral or a storm.",
      },
      {
        type: "quote",
        text: "Record each fact once, when it happens. Everything else is arithmetic, and arithmetic is what a computer is for.",
      },
      { type: "h2", text: "Where to start if you are still on paper" },
      {
        type: "p",
        text: "Do not try to move ten years of records. Start with the people who come every week, this Sunday's head count, and this month's giving. One quarter later you will have a return that assembles itself, and you can add the history at your own pace, or never.",
      },
    ],
  },
  {
    slug: "moving-your-register-from-a-book",
    title: "Moving your church register from a book to a computer",
    category: "Church admin",
    date: "September 2026",
    published: "2026-09-04",
    updated: "2026-10-21",
    excerpt:
      "Churches lose their records to floods, fires, and the one person who knew where everything was. Moving the register is less work than it looks, and there is a right order to do it in.",
    answer:
      "Do not move a church register by typing the whole book first. Start with the people who come every week, set up your classes and their leaders, record this Sunday's service, and add the rest of the book gradually as people come up. If part of it is already in Excel, import it rather than retyping, format phone numbers as text so 0244 keeps its zero, write dates as 1990-04-03, and keep writing in the book for a month until the computer has proved itself.",
    body: [
      {
        type: "p",
        text: "Most churches have their register in a hardback book, and it works, until it does not. What a good register should contain is covered in the [register keeping guide](/blog/church-record-keeping-guide-ghana); this piece is about the move. The book is in the vestry when the person who needs it is at home. It gets wet. The handwriting from 1998 is nobody's now. And the class leader who kept the real list of who still attends has moved away.",
      },
      { type: "h2", text: "Do not start by typing everything" },
      {
        type: "p",
        text: "The most common mistake is treating this as a data entry project: sitting down with the book and typing four hundred names before using the software for anything. It takes weeks, it is dull, and churches abandon it halfway through with half a register in two places, which is worse than where they started.",
      },
      { type: "p", text: "A better order:" },
      {
        type: "list",
        items: [
          "Start with the people who come every week. That is your working register, and it is usually a fraction of the book",
          "Add your classes and fellowships, and who leads each one, before adding members, so people can be filed correctly as they go in",
          "Record this Sunday's service. The system starts being useful immediately rather than after the typing is done",
          "Add the rest of the book gradually, or when a person next comes up, a wedding, a transfer, a funeral",
        ],
      },
      { type: "h2", text: "If part of it is already typed" },
      {
        type: "p",
        text: "Many churches have a partial list in Excel from some earlier effort. That is worth more than it looks. [Fold reads your own column headings](/works-with/excel). Export it as CSV and import it, rather than retyping. Good software reads your column headings rather than making you rename them, and tells you which rows it could not use so you can fix them.",
      },
      {
        type: "p",
        text: "Two things to watch when exporting from Excel. Phone numbers lose their leading zero unless the column is formatted as text, so 0244 becomes 244. And dates written as 03/04/1990 are ambiguous, that is March in some systems and April in others. Where a date matters, write it as 1990-04-03, which cannot be misread.",
      },
      {
        type: "table",
        caption: "Two things that go wrong exporting a register from Excel",
        head: ["Column", "What goes wrong", "The fix"],
        rows: [
          ["Phone numbers", "The leading zero is dropped, so 0244 becomes 244", "Format the column as text before exporting"],
          ["Dates", "03/04/1990 is March in some systems and April in others", "Write it as 1990-04-03"],
        ],
      },
      {
        type: "image",
        src: "/screens/members.webp",
        alt: "The members register in Fold, each member with their class, membership category and phone number, searchable.",
        caption: "A register once it is on a computer, each member with their class, category and phone number. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      { type: "h2", text: "Decide what you actually need to record" },
      {
        type: "p",
        text: "There is a temptation to capture everything: occupation, marital status, education, next of kin. Resist it at the start. Every field you add is a field somebody has to fill in four hundred times, and a mostly-empty column tells you nothing.",
      },
      {
        type: "p",
        text: "A name and a phone number is a working register. Add a member type if your denomination distinguishes them. Everything else can wait until you know you will use it.",
      },
      { type: "h2", text: "Keep the book" },
      {
        type: "p",
        text: "Do not throw it away, and do not stop writing in it on the first Sunday. Run both for a month. When the computer has not lost anything and the return came out right, the book becomes the archive it should have been all along.",
      },
    ],
  },
  {
    slug: "what-mobile-money-costs-a-church",
    title: "What mobile money actually costs a church in Ghana",
    category: "Giving",
    date: "September 2026",
    published: "2026-09-03",
    updated: "2026-10-21",
    excerpt:
      "The headline rate is not the number that matters. For churches collecting many small offerings, the minimum fee per transaction can cost more than the percentage.",
    answer:
      "Receiving mobile money costs a church in Ghana around 1.95 percent per gift through the major processors, so a GHS 500 tithe costs about ten cedis. The number to check is any minimum fee per transaction: a 30 pesewa minimum turns a GHS 5 offering into a 6 percent charge, three times the headline rate. Model fees on the amounts your congregation actually gives, and check settlement time, onboarding documents and whether all three networks are accepted.",
    body: [
      {
        type: "p",
        text: "Mobile money is the obvious way for a church to accept giving from members who are not in the building, and providers advertise a straightforward percentage. What that headline rate does not tell you is what it costs on the amounts churches actually collect.",
      },
      { type: "h2", text: "The percentage is the easy part" },
      {
        type: "p",
        text: "Rates in Ghana cluster closely. At the time of writing the major processors charge around 1.95 per cent on mobile money, and the differences between them are small enough that price alone should not decide it. [How to set it up for a church](/blog/how-to-set-up-mobile-money-giving-for-your-church) is a separate piece.",
      },
      {
        type: "p",
        text: "On a GHS 500 tithe, that is about ten cedis. Reasonable, and comparable to what handling and banking cash costs in time.",
      },
      { type: "h2", text: "The minimum fee is what to look at" },
      {
        type: "p",
        text: "Some processors apply a minimum charge per transaction, often around 30 pesewas. On a large tithe that is invisible. On a GHS 5 offering it is six per cent, three times the advertised rate.",
      },
      {
        type: "p",
        text: "This matters more for churches than for most businesses, because a congregation gives in many small amounts rather than a few large ones. Two hundred members giving GHS 10 each is a very different fee bill from two members giving GHS 1,000.",
      },
      {
        type: "table",
        caption: "The fee on one gift, with and without a minimum",
        head: ["Gift", "At 1.95 percent, no minimum", "At 1.95 percent with a 30 pesewa minimum", "Effective rate with the minimum"],
        rows: [
          ["GHS 5", "About GHS 0.10", "GHS 0.30", "6 percent"],
          ["GHS 10", "About GHS 0.20", "GHS 0.30", "3 percent"],
          ["GHS 100", "GHS 1.95", "GHS 1.95", "1.95 percent"],
          ["GHS 500", "GHS 9.75", "GHS 9.75", "1.95 percent"],
        ],
        note: "Arithmetic on the rates in this article. Paystack publishes 1.95 percent on mobile money in Ghana with no minimum per transaction; the 30 pesewa minimum is the kind some processors apply.",
      },
      {
        type: "table",
        caption: "GHS 2,000 given two ways",
        head: ["How it was given", "Fee at 1.95 percent, no minimum", "Fee with a 30 pesewa minimum"],
        rows: [
          ["200 members giving GHS 10 each", "GHS 39.00", "GHS 60.00"],
          ["2 members giving GHS 1,000 each", "GHS 39.00", "GHS 39.00"],
        ],
        note: "Arithmetic on the rates in this article. The same total costs more than half as much again when it arrives in small gifts under a minimum fee.",
      },
      {
        type: "quote",
        text: "Model your fees on the amounts your congregation actually gives, not on the headline rate.",
      },
      { type: "h2", text: "What else to check before signing up" },
      {
        type: "list",
        items: [
          "Whether there is a minimum fee, and what it is. This is the number that will surprise you",
          "How long settlement takes. Daily settlement is common; some processors hold funds two or three days",
          "What documents onboarding requires. Some accept a Ghana Card and a personal payout account; others require full business registration, an operating permit and a district assembly licence",
          "Whether the account can accept all three networks, MTN, Telecel and AirtelTigo, or only some",
        ],
      },
      { type: "h2", text: "Keep cash first" },
      {
        type: "p",
        text: "The strongest argument for mobile money is not that it replaces the offering bowl. It is that it catches the giving that would otherwise not happen: the member who is travelling, the one who is ill, the one who forgot to draw cash.",
      },
      {
        type: "p",
        text: "A church that makes mobile money the main path will exclude the members who do not use it, and in most congregations that is still a large number of people, often the oldest and most faithful. Cash should stay the default and mobile money should sit beside it.",
      },
      {
        type: "image",
        src: "/screens/giving.webp",
        alt: "The giving page in Fold: tithes and offerings by member, cash and mobile money side by side, each with its date and reference.",
        caption: "Cash counted on Sunday and mobile money through the week, in one ledger. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      {
        type: "sources",
        items: [
          { label: "Paystack, transaction pricing for Ghana, 1.95 percent on mobile money", url: "https://paystack.com/gh/pricing" },
        ],
      },
    ],
  },
  {
    slug: "noticing-when-a-member-stops-coming",
    title: "Noticing when a member has quietly stopped coming",
    category: "Pastoral care",
    date: "September 2026",
    published: "2026-09-02",
    updated: "2026-10-21",
    excerpt:
      "People rarely leave a church by announcing it. They come less, then not at all, and by the time anyone notices it has been four months. Head counts cannot see it. Here is what can.",
    answer:
      "To notice when a member has quietly stopped coming, record who attended each service by name, not just a head count, and compare each member against their own pattern rather than the congregation's average. Someone who came almost every week for six months and has missed the last six weeks is worth a phone call; someone who has always come twice a year is not drifting. Judge attendance against the services actually held, and expect a few weeks of recording before any pattern appears.",
    body: [
      {
        type: "p",
        text: "Almost nobody leaves a church by telling the pastor. They come fortnightly instead of weekly, then monthly, then at Christmas, then not at all. Six months later somebody asks after them and nobody is quite sure when they were last seen.",
      },
      {
        type: "p",
        text: "By that point a visit is a difficult conversation. Four months earlier it would have been a phone call. Fold's [insights page](/help/attendance/who-has-stopped-coming) exists to make it a phone call.",
      },
      { type: "h2", text: "Why a head count cannot tell you" },
      {
        type: "p",
        text: "Most churches record attendance as a number: so many men, so many women. It is quick, it is what the return asks for, and it is genuinely useful for spotting whether the congregation is growing.",
      },
      {
        type: "p",
        text: "But a total cannot tell you who is missing. A church of 300 that loses eight regular members and gains eight visitors looks identical on paper, while eight families have quietly drifted away.",
      },
      { type: "h2", text: "The signal is a change, not a level" },
      {
        type: "p",
        text: "The instinct is to look for low attendance. That is the wrong measure, and it produces a list of people who were never very involved in the first place. Someone who has always come twice a year is not drifting. They are simply someone who comes twice a year.",
      },
      {
        type: "p",
        text: "What matters is a change against a person's own pattern. Someone who came almost every week for six months and has not been seen for six weeks is a different case entirely, and that is the one worth a phone call.",
      },
      {
        type: "quote",
        text: "Compare each member against their own history, not against the congregation's average.",
      },
      {
        type: "table",
        caption: "A change against a person's own pattern, not a low level",
        head: ["Member", "Their pattern", "Recently", "Worth a phone call?"],
        rows: [
          ["Always comes twice a year", "Twice a year", "Twice a year", "No, nothing has changed"],
          ["Came almost every week for six months", "Weekly", "Not seen for six weeks", "Yes"],
          ["Missed the two Sundays the church did not meet", "Weekly", "Present at every service held", "No, judge against services held"],
        ],
      },
      {
        type: "image",
        src: "/screens/insights.webp",
        alt: "The insights page in Fold listing members who have drifted from their own attendance pattern.",
        caption: "Who has quietly stopped coming, compared with their own pattern. Shown for a demonstration society with invented members.",
        width: 2560,
        height: 1600,
      },
      { type: "h2", text: "Measure against services actually held" },
      {
        type: "p",
        text: "One detail that is easy to get wrong: attendance has to be judged against the services the church actually held, not against the number of weeks. If your church did not meet for two Sundays, everybody's attendance looks worse, and a naive calculation will hand the pastor a list of forty people who have done nothing unusual.",
      },
      { type: "h2", text: "What it costs to start" },
      {
        type: "p",
        text: "The only new work is naming who attended, rather than only counting. On paper that is a slow job. Done on a phone, with a searchable list and one save at the end, it takes a couple of minutes at the back of the service, and it need not be perfect. Even the regulars alone will tell you most of what you need.",
      },
      {
        type: "p",
        text: "And there is no shortcut on time. You cannot know who is drifting until there is a pattern to drift from, which means a few weeks of recording before anything useful appears. That is worth saying plainly, because software that promises otherwise is guessing.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export const sortedPosts = [...POSTS].sort((a, b) =>
  b.published.localeCompare(a.published)
);

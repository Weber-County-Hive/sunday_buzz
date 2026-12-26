// The Sunday Buzz — issue list. Newest first.
// To add an issue: copy the block below, paste it at the TOP of the list, and change each value.
// tags: the search words shown as buttons on the front page (names, districts, places, topics). The search box also reads every issue page in full.
const BUZZ_ISSUES = [
  {
    num: "14",
    date: "Dec. 27, 2026",
    title: "The Sunday Buzz — Dec. 27, 2026",
    summary: "Five stories from the public record: how long Utah should keep a record of where your car has been, High Desert Tech Park’s county vote, the bill to end preliminary municipalities, Beaver County’s Dec. 1 energy docket, and a Christmas truce for our own backyard. Plus free railroad land from the archive, what we corrected, every repo update and the dates ahead.",
    link: "2026-12-27.html",
    tags: ["plate readers", "Privacy Governing Board", "Ogden Police", "S.B. 34", "High Desert Tech Park", "Carbon County", "data centers", "H.B. 37", "preliminary municipalities", "Echo Canyon", "Willow", "Rex Shipp", "Beaver County", "Google", "Mineral Mountains", "Inland Port", "UIPA", "Hooper Crossing", "Stuart Adams", "West Weber highway", "Froerer", "Kier", "signature gathering", "health care money", "Christmas Truce", "Union Station", "corrections", "cartoon", "Encyclopedia"]
  },
  {
    num: "13",
    date: "Dec. 20, 2026",
    title: "The Sunday Buzz — Dec. 20, 2026",
    summary: "Six stories from the public record: who decides at MIDA and the Inland Port (Who Decides, Parts 3 and 4), Weber County’s “Federal Immigration” budget lines, the Wolf Creek water case, Harrisville’s bond petition, and who got Weber County’s pandemic relief money. Plus every repo update and the dates ahead.",
    link: "2026-12-20.html",
    tags: ["Who Decides", "MIDA", "Jerry Stevenson", "Inland Port", "UIPA", "correction", "287(g)", "ICE", "Federal Immigration budget lines", "Weber County budget", "Wolf Creek", "water", "legal defense fee", "Harrisville", "bond petition", "referendum", "ARPA", "pandemic relief", "Osprey Ranch", "sewer", "Powder Mountain", "plate readers", "Ogden alleys", "Accessibility and Disability Commission", "Encyclopedia"]
  },
  {
    num: "12",
    date: "Dec. 13, 2026",
    title: "The Sunday Buzz — Dec. 13, 2026",
    summary: "Nine stories from the public record: who writes Utah’s campaign money rules and who picks its judges (Who Decides, Parts 1 and 2), the Commissioner and his wife on the Weber Housing Authority board, the Utah GOP’s nonprofit postage permit, who recruits candidates before the ballot, Powder Mountain’s rewritten agreement read page by page, Weber County’s redevelopment spending, the Weber Fire District hearings, and Comment vs. Record on visa overstays. Plus how DOE cleared the Great Salt Lake lithium plant, the Colorado River from the 1926 archive, and the dates ahead.",
    link: "2026-12-13.html",
    tags: ["Who Decides", "campaign finance", "caucus PACs", "judges", "Judicial Nominating Commission", "chief justice", "Weber Housing Authority", "Gage Froerer", "Gloria Froerer", "RESCOM", "Utah GOP", "State Party Indicia", "postage", "CMV PAC", "signature gathering", "Powder Mountain", "ZDA2026-05", "Summit Pass Road", "Spring Park Road", "Nordic Village", "Ogden Valley City", "Weber County RDA", "Weber Fire District", "visa overstay", "Great Salt Lake", "lithium", "Waterleaf", "Colorado River", "George Dern"]
  },
  {
    num: "11",
    date: "Dec. 6, 2026",
    title: "The Sunday Buzz — Dec. 6, 2026",
    summary: "Nine stories from the public record: Weber County’s 287(g) agreement with ICE, one book list’s path through Utah’s government, who gets paid to market a candidate, how campaigns find you, the county’s 2027 budget, the clean energy opt-in draft, Ogden Valley City’s $1.4 million assumption, S.B. 20’s telecom tax change, and $450 million in MIDA bonds. Plus the corrected Weber Housing Authority total, Weber County’s 1927 budget from the archive, and the dates ahead.",
    link: "2026-12-06.html",
    tags: ["287(g)", "ICE", "Weber County Sheriff", "immigration court", "Federal Immigration budget lines", "How immigration works", "RatedBooks.org", "school library books", "State School Board", "Ken Ivory", "H.B. 29", "Reagan Outdoor Advertising", "campaign marketing", "polling", "voter data", "texting", "Weber County budget", "2027 budget", "pay raises", "Clean Energy Charge", "H.B. 238", "opt out", "Carl Albrecht", "Evan Vickers", "Ogden Valley City", "feasibility study", "sales tax", "S.B. 20", "telecom tax", "Curtis Bramble", "MIDA", "Mountain Village", "bonds", "Weber Housing Authority", "Gage Froerer", "correction", "2027 bill files", "H.B. 115", "Powder Beach", "Huntsville", "From the Archive", "Amos Hammon", "Utah Taxpayers Association"]
  },
  {
    num: "10",
    date: "Nov. 29, 2026",
    title: "The Sunday Buzz — Nov. 29, 2026",
    summary: "Six stories from the public record: the last three parts of Who Gets a Say (Lost Ideals, The Fracture, It Happened Before), the clean energy charge coming to Ogden power bills, the life of the Great Salt Lake, and free land then vs. affordable housing now. Plus the 2027 Legislature rosters, 13 new House profiles, the Utah Taxpayers' Association's 1926 bond-vote plan, every repo update, and the dates ahead.",
    link: "2026-11-29.html",
    tags: ["Who Gets a Say", "Lost Ideals", "The Fracture", "It Happened Before", "unaffiliated voters", "Spencer Cox", "Phil Lyman", "Clean Energy Charge", "Rocky Mountain Power", "opt out", "Ogden", "Great Salt Lake", "brine shrimp", "HTRZ", "S.B. 217", "Wayne Harper", "affordable housing", "2027 Legislature", "roster", "Utah House", "Utah Senate", "Mike Schultz", "Karianne Lisonbee", "Jordan Teuscher", "Jerry Stevenson", "Point of the Mountain", "H.B. 197", "H.B. 33", "political signs", "Selling the Vote", "Elevate Strategies", "Doers Network", "GRAMA appeals", "Weber Fire District", "Code of Ethics", "property taxes", "Utah Taxpayers Association", "Amendment B", "bond elections", "From the Archive", "H. H. Rolapp"]
  },
  {
    num: "09",
    date: "Nov. 22, 2026",
    title: "The Sunday Buzz — Nov. 22, 2026",
    summary: "Nine stories from the public record: Speaker Schultz and the Inland Port, the coming repeal of developer-created towns, gambling money in Utah campaigns, the Rubicon lawsuit, Wildcat Square, Pineview's flowing well, and the Who Gets a Say series. Plus the new Who Decides series, Echo Reservoir from 1926 to today, every repo update, and the dates ahead.",
    link: "2026-11-22.html",
    tags: ["Mike Schultz", "Inland Port", "UIPA", "Stratos", "West Weber", "S.B. 258", "preliminary municipalities", "H.B. 115", "repeal", "gambling", "Derek Brown", "Attorney General", "Rubicon", "Government in Court", "Wildcat Square", "Ogden RDA", "Pineview", "artesian well", "Who Gets a Say", "Holding Power", "Selling the Vote", "Ben McAdams", "Prop 4", "Who Decides", "caucus PACs", "courts", "MIDA", "records laws", "school book laws", "Weber County budget", "Ogden Valley City", "S.B. 20", "Clean Energy Charge", "Ivory Homes", "Overland", "school trust", "How We Found It", "Tactical Campaigns", "CIB", "State Indicia", "Echo Reservoir", "Weber River", "water", "From the Archive", "canvass", "Hansel Valley"]
  },
  {
    num: "08",
    date: "Nov. 15, 2026",
    title: "The Sunday Buzz — Nov. 15, 2026",
    summary: "Five stories from the public record: Hope of Utah and the Renda nonprofits, the Hansel Valley water filing, Amendment B and Prop 4, the Utah GOP's postage permit, and the cost of staying in a home. Plus the new Who Gets a Say series, a 1926 school board election next to the Wildcat Square vote, every repo update, and the dates ahead.",
    link: "2026-11-15.html",
    tags: ["Hope of Utah", "Jamie Renda", "Path Forward Utah", "nonprofits", "state grants", "Hansel Valley", "Salt Wells Spring", "water rights", "data centers", "Amendment B", "Prop 4", "redistricting", "election results", "canvass", "Utah GOP", "State Indicia", "postage", "housing", "property taxes", "West Weber", "$7,500", "BlackPine", "West Haven", "21 South", "Ogden", "Wildcat Square", "1781 Gibson Ave", "Ogden School District", "school board", "From the Archive", "Who Gets a Say", "Holding Power", "Selling the Vote", "Lost Ideals", "The Fracture", "It Happened Before", "Judicial Confirmation", "judges", "Follow the Deed", "Great Salt Lake", "Dan Hemmert", "H.B. 507"]
  },
  {
    num: "07",
    date: "Nov. 8, 2026",
    title: "The Sunday Buzz — Nov. 8, 2026",
    summary: "Five stories from the public record: the Inland Port hearing checked against UIPA's own records, the HD-39 case file, how Utah's count and canvass work, the Build HUBS Act and housing costs, the HD-38 and HD-14 open seats, and the meetings and canvass dates coming up.",
    link: "2026-11-08.html",
    tags: ["Inland Port", "UIPA", "Unelected Power", "HD-39", "Ken Ivory", "Drew Howells", "book laws", "election results", "canvass", "recount", "SD-11", "housing", "Build HUBS", "HD-38", "HD-14", "Plain City", "HD-6", "Ogden RDA", "1781 Gibson Ave", "Wildcat Square", "West Weber", "data centers", "Weber County budget", "Interim Committee", "Candidates 2026"]
  },
  {
    num: "06",
    date: "Nov. 1, 2026",
    title: "The Sunday Buzz — Nov. 1, 2026",
    summary: "Fourteen stories, How PIDs Work, the housing and Ogden case files, the Wildcat Square CRA, how a book gets pulled from every Utah school, Utah's school book laws, Brammer's record, Falcon Hill and Roy, MAP 010 and MAP 011, Hansel Valley, the new GSL Votes repo, and where to vote on Nov. 3.",
    link: "2026-11-01.html",
    tags: ["PID", "How PIDs Work", "housing", "Build HUBS", "Ogden", "Wildcat Square", "CRA", "Weber State", "school books", "book removal", "State School Board", "Bill Tracker", "Brady Brammer", "SD-21", "SD-7", "HD-6", "HD-66", "HD-13", "UT-4", "Wasatch", "Seat C", "Roy", "Prop 10", "Falcon Hill", "MIDA", "Utah Taxpayers Association", "Hansel Valley", "Box Elder", "data centers", "Great Salt Lake", "GSL Votes", "Jason Kyle", "maps", "FrontRunner", "TRAX", "Election Day", "vote"]
  },
  {
    num: "05",
    date: "Oct. 25, 2026",
    title: "The Sunday Buzz — Oct. 25, 2026",
    summary: "Six stories, 57 judges, the bills that never got a final vote, Altura and Roy's Prop 10, ten years of petition laws, the Checkbox and Utah Taxpayers Association case files, the Inland Port hearing check, nuclear and data centers, the Bears Ears fact-check, and where and when to vote.",
    link: "2026-10-25.html",
    tags: ["judges", "JPEC", "Crosby", "UT-2", "UT-4", "HD-66", "Doers Network", "GRAMA", "checkbox", "at-risk", "Bill Tracker", "petition laws", "initiative", "referendum", "Utah Taxpayers Association", "Weber Fire District", "annexation", "Roy", "Riverdale", "Inland Port", "UIPA", "data centers", "nuclear", "West Weber", "Bears Ears", "Grand Staircase", "public lands", "Altura", "North Ogden", "Prop 10", "Election Day", "vote"]
  },
  {
    num: "04",
    date: "Oct. 18, 2026",
    title: "The Sunday Buzz — Oct. 18, 2026",
    summary: "Six stories, all 57 judges on your ballot with the new judge rubric, the Research Your Candidates guide from the Roy library talk, Utah's tax laws in eight pages, the Grand Hyatt and MIDA, two new audits with plain-words pages, the cartoon page, and every repo update tagged New or Updated.",
    link: "2026-10-18.html",
    tags: ["judges","judicial retention","JPEC","judge rubric","Research Your Candidates","Roy library","HD-66","Troy Shelley","Taxation","tax cuts","tax increases","62 bills","TIF","PID","MIDA","Grand Hyatt","Deer Valley","Weber County taxes","audits","World Trade Center Utah","iMpact Utah","MEP","GOED","Weber Housing Authority","cartoons","Drawn From the Record","News Spotlights","Agent Orange","Sunset","Pineview","Ogden Valley","Huntsville","artesian wells","checkbox","H.B. 504","Froerer","campaign finance deadlines"]
  },
  {
    num: "03",
    date: "Oct. 11, 2026",
    title: "The Sunday Buzz — Oct. 11, 2026",
    summary: "Six stories, the Amendments A and B case file with Fact or Fiction, a quiz and checked comments, two new surveillance pieces, the EDCUtah profile, Counting the Jobs, the new tips log, and every repo update tagged New or Updated.",
    link: "2026-10-11.html",
    tags: ["Amendment A","Amendment B","S.J.R. 2","H.J.R. 10","H.B. 481","ballot","initiative","referendum","60%","Fact or Fiction","quiz","Transparency","Surveillance","Flock","ALPR","EDCUtah","Unelected Power","Ryan Starks","Jon Hawkins","Site Ready Utah","West Weber","data centers","Stratos","Counting the Jobs","tips","Truth in Taxation","property tax","Eagle Mountain","Community Calendar","Wasatch County","Pioneer Trail"]

  },
  {
    num: "02",
    date: "Oct. 4, 2026",
    title: "The Sunday Buzz — Oct. 4, 2026",
    summary: "Seven stories, Sept. 30 money in seven race files, new HD-6, UT-2 and SD-7 files, one grading scale for every party, four new maps, the Utah Referendum Docket, the Weber and Wasatch voter guides, West Haven's energy tax, the Ledger's industry pages, and every repo update tagged New, Updated or Fixed.",
    link: "2026-10-04.html",
    tags: ["Candidates 2026","Sept. 30 reports","HD-6","UT-2","SD-7","SD-6","HD-16","Stevenson","Treasure","Hollist","Bishop","Moore","Crosby","Josh Smith","voter guide","Weber County","Wasatch County","Davis County","grades","disclosure forms","Utah Maps","Amendment B","referendum","Roy","Prop 10","Uintah","Eagle Mountain","West Haven","energy tax","Powder Mountain","water","Weber Fire District","Ledger","PAC","H3 PAC","Collective","Bill-Tracker","H.B. 507","S.B. 258"]

  },
  {
    num: "01",
    date: "Sept. 27, 2026",
    title: "The Sunday Buzz — Sept. 27, 2026",
    summary: "Six stories, five new Utah Maps, Weber Fire District taxes, S.B. 206 and H.B. 276, eleven race files, the new Public Lands and Collective sections, and the Oct. 1 fire district hearing.",
    link: "2026-09-27.html",
    tags: ["Great Salt Lake","water","Utah Maps","tax increment","PIDs","Ogden Valley","sales tax","Weber County","Weber Fire District","property tax","S.B. 206","H.B. 276","Bill-Tracker","Candidates 2026","SD-9","SD-11","SD-12","SD-13","SD-18","SD-19","SD-20","SD-23","HD-17","HD-26","HD-27","Public Lands","trust lands","Collective","Red Rover","Utah Hive Politics"]

  }
];

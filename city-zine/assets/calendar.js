// Boston local dates. Add confirmed shows as [YYYY-MM-DD, title with time, site-relative path or URL].
const cityEvents = [
 [
  "2013-05-10",
  "Bane Voice #1",
  "bane-voice/index.html#bv-1"
 ],
 [
  "2013-06-15",
  "Bane Voice #2",
  "bane-voice/index.html#bv-2"
 ],
 [
  "2013-08-31",
  "Bane Voice #3",
  "bane-voice/index.html#bv-3"
 ],
 [
  "2013-10-19",
  "Bane Voice #4",
  "bane-voice/index.html#bv-4"
 ],
 [
  "2013-11-09",
  "Bane Voice #5",
  "bane-voice/index.html#bv-5"
 ],
 [
  "2013-12-14",
  "Bane Voice #6",
  "bane-voice/index.html#bv-6"
 ],
 [
  "2014-03-01",
  "Bane Voice #7",
  "bane-voice/index.html#bv-7"
 ],
 [
  "2014-03-22",
  "Bane Voice #8",
  "bane-voice/index.html#bv-8"
 ],
 [
  "2014-04-12",
  "Bane Voice #9",
  "bane-voice/index.html#bv-9"
 ],
 [
  "2014-05-31",
  "Bane Voice #10",
  "bane-voice/index.html#bv-10"
 ],
 [
  "2014-06-14",
  "Bane Voice #11",
  "bane-voice/index.html#bv-11"
 ],
 [
  "2014-07-12",
  "Bane Voice #12",
  "bane-voice/index.html#bv-12"
 ],
 [
  "2014-08-08",
  "Bane Voice #13",
  "bane-voice/index.html#bv-13"
 ],
 [
  "2014-09-20",
  "Bane Voice #14",
  "bane-voice/index.html#bv-14"
 ],
 [
  "2014-11-15",
  "Bane Voice #15",
  "bane-voice/index.html#bv-15"
 ],
 [
  "2014-12-20",
  "Bane Voice #16",
  "bane-voice/index.html#bv-16"
 ],
 [
  "2015-01-31",
  "Bane Voice #17",
  "bane-voice/index.html#bv-17"
 ],
 [
  "2015-03-07",
  "Bane Voice #18",
  "bane-voice/index.html#bv-18"
 ],
 [
  "2015-04-04",
  "Bane Voice #19",
  "bane-voice/index.html#bv-19"
 ],
 [
  "2015-05-02",
  "Bane Voice #20",
  "bane-voice/index.html#bv-20"
 ],
 [
  "2015-05-30",
  "Bane Voice #21",
  "bane-voice/index.html#bv-21"
 ],
 [
  "2015-06-20",
  "Bane Voice #22",
  "bane-voice/index.html#bv-22"
 ],
 [
  "2015-06-24",
  "Open Mic #1 · Jake McKelvie",
  "mic-archive/index.html#mic-1"
 ],
 [
  "2015-07-09",
  "Open Mic #2 · Greg McKillop",
  "mic-archive/index.html#mic-2"
 ],
 [
  "2015-08-20",
  "Open Mic #3 · Lady Queen Paradise",
  "mic-archive/index.html#mic-3"
 ],
 [
  "2015-08-22",
  "Bane Voice #23 · Final show",
  "bane-voice/index.html#bv-23"
 ],
 [
  "2015-09-10",
  "Open Mic #4 · Brian Milligram",
  "mic-archive/index.html#mic-4"
 ],
 [
  "2015-10-08",
  "Open Mic #5 · Charlie Stern, Laura Fattaruso",
  "mic-archive/index.html#mic-5"
 ],
 [
  "2015-11-12",
  "Open Mic #6 · Judy Chong",
  "mic-archive/index.html#mic-6"
 ],
 [
  "2015-12-10",
  "Open Mic #7 · Ben Mueller & The Low Ceilings",
  "mic-archive/index.html#mic-7"
 ],
 [
  "2016-01-14",
  "Open Mic #8 · Running Laps",
  "mic-archive/index.html#mic-8"
 ],
 [
  "2016-02-11",
  "Open Mic #9 · Absinthe Rose",
  "mic-archive/index.html#mic-9"
 ],
 [
  "2016-02-14",
  "Lonely Hearts Club’s Valentine’s Day Special · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#valentines-2016"
 ],
 [
  "2016-03-10",
  "Open Mic #10 · Cheese Boys",
  "mic-archive/index.html#mic-10"
 ],
 [
  "2016-03-30",
  "Baby Gig #0 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-0"
 ],
 [
  "2016-04-14",
  "Open Mic #11 · la llorona",
  "mic-archive/index.html#mic-11"
 ],
 [
  "2016-04-26",
  "Baby Gig #1 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-1"
 ],
 [
  "2016-05-12",
  "Open Mic #12 · Cal Angus",
  "mic-archive/index.html#mic-12"
 ],
 [
  "2016-06-09",
  "Open Mic #13 · Little Musket, QHS Poetry",
  "mic-archive/index.html#mic-13"
 ],
 [
  "2016-06-10",
  "Baby Gig #2 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-2"
 ],
 [
  "2016-06-21",
  "Baby Gig #3 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-3"
 ],
 [
  "2016-07-14",
  "Open Mic #14 · Lauren Hurley",
  "mic-archive/index.html#mic-14"
 ],
 [
  "2016-08-11",
  "Open Mic #15 · Alisa Amador",
  "mic-archive/index.html#mic-15"
 ],
 [
  "2016-09-27",
  "Baby Gig #4 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-4"
 ],
 [
  "2016-10-13",
  "Open Mic #16 · Anju",
  "mic-archive/index.html#mic-16"
 ],
 [
  "2016-10-16",
  "Baby Gig #5 · Blockbuster Video (Allston)",
  "baby-gigs/index.html#gig-5"
 ],
 [
  "2016-10-28",
  "Baby Gig #6 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-6"
 ],
 [
  "2016-11-10",
  "Open Mic #17 · Ellen (Palehound)",
  "mic-archive/index.html#mic-17"
 ],
 [
  "2016-11-11",
  "Baby Gig #7 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-7"
 ],
 [
  "2016-12-01",
  "Baby Gig #8 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-8"
 ],
 [
  "2016-12-08",
  "Open Mic #18 · Sidney Gish",
  "mic-archive/index.html#mic-18"
 ],
 [
  "2016-12-16",
  "First Winter Gala",
  "winter-gala/index.html#gala-2016"
 ],
 [
  "2017-01-12",
  "Open Mic #19 · Tiffany's House",
  "mic-archive/index.html#mic-19"
 ],
 [
  "2017-01-31",
  "Baby Gig #9 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-9"
 ],
 [
  "2017-03-03",
  "Baby Gig #10 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-10"
 ],
 [
  "2017-03-09",
  "Open Mic #20 · C i d e r d o w n",
  "mic-archive/index.html#mic-20"
 ],
 [
  "2017-03-17",
  "Baby Gig #11 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-11"
 ],
 [
  "2017-04-13",
  "Open Mic #21 · Luca Payet",
  "mic-archive/index.html#mic-21"
 ],
 [
  "2017-05-01",
  "Baby Gig #12 · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#gig-12"
 ],
 [
  "2017-05-11",
  "Open Mic #22 · Bedbug",
  "mic-archive/index.html#mic-22"
 ],
 [
  "2017-06-24",
  "The Last Show · Bummer City Hall (Quincy)",
  "baby-gigs/index.html#last-show"
 ],
 [
  "2017-09-04",
  "Open Mic #23 · Good Heads, Better Shoulders",
  "mic-archive/index.html#mic-23"
 ],
 [
  "2017-10-12",
  "Open Mic #24 · Really Great",
  "mic-archive/index.html#mic-24"
 ],
 [
  "2017-10-16",
  "Baby Gig #13 · Blockbuster Video (Allston)",
  "baby-gigs/index.html#gig-13"
 ],
 [
  "2017-11-09",
  "Open Mic #25 · Gauntly",
  "mic-archive/index.html#mic-25"
 ],
 [
  "2017-12-14",
  "Open Mic #26 · Ultra Chapelle",
  "mic-archive/index.html#mic-26"
 ],
 [
  "2018-01-11",
  "Open Mic #27 · Emma Fuchs",
  "mic-archive/index.html#mic-27"
 ],
 [
  "2018-02-08",
  "Open Mic #28 · Trash Girl",
  "mic-archive/index.html#mic-28"
 ],
 [
  "2018-03-08",
  "Open Mic #29 · Can't Relate",
  "mic-archive/index.html#mic-29"
 ],
 [
  "2018-03-09",
  "MCtheProfessor.GOV · Lecture #1 · The Aviary · Jamaica Plain, MA",
  "mctheprofessor/index.html#show-2018-03-09"
 ],
 [
  "2018-03-18",
  "Baby Gig #14 · Blockbuster Video (Allston)",
  "baby-gigs/index.html#gig-14"
 ],
 [
  "2018-04-12",
  "Open Mic #30 · Rat Tally",
  "mic-archive/index.html#mic-30"
 ],
 [
  "2018-04-26",
  "MCtheProfessor.GOV · Lectures #1 & #2 · Pink Noise Studios · Somerville, MA",
  "mctheprofessor/index.html#show-2018-04-26"
 ],
 [
  "2018-05-10",
  "Open Mic #31 · Melissa Saint",
  "mic-archive/index.html#mic-31"
 ],
 [
  "2018-06-14",
  "Open Mic #32 · Maggie Rosenberg",
  "mic-archive/index.html#mic-32"
 ],
 [
  "2018-06-23",
  "MCtheProfessor.GOV · Lecture #3 · The Democracy Center · Cambridge, MA",
  "mctheprofessor/index.html#show-2018-06-23"
 ],
 [
  "2018-07-25",
  "MCtheProfessor.GOV · Lecture #4 · Riverwalk Cafe · Nashua, NH",
  "mctheprofessor/index.html#show-2018-07-25"
 ],
 [
  "2018-09-13",
  "Open Mic #33 · (Tanzi cancelled)",
  "mic-archive/index.html#mic-33"
 ],
 [
  "2018-10-11",
  "Open Mic #34 · Einstein",
  "mic-archive/index.html#mic-34"
 ],
 [
  "2018-11-08",
  "Open Mic #35 · McKinley Theobald",
  "mic-archive/index.html#mic-35"
 ],
 [
  "2018-11-16",
  "MCtheProfessor.GOV · Lecture #5 · Mill no. 5 · Lowell, MA",
  "mctheprofessor/index.html#show-2018-11-16"
 ],
 [
  "2018-12-13",
  "Open Mic #36 · Lonesome Joan",
  "mic-archive/index.html#mic-36"
 ],
 [
  "2018-12-21",
  "Winter Gala",
  "winter-gala/index.html#gala-2018"
 ],
 [
  "2019-01-10",
  "Open Mic #37 · Rodney Dominique",
  "mic-archive/index.html#mic-37"
 ],
 [
  "2019-02-14",
  "Open Mic #38 · Grace Givertz",
  "mic-archive/index.html#mic-38"
 ],
 [
  "2019-02-19",
  "MCtheProfessor.GOV · Lecture #4 (reprise) · Pink Noise Studios · Somerville, MA",
  "mctheprofessor/index.html#show-2019-02-19"
 ],
 [
  "2019-03-14",
  "Open Mic #39 · Morgan Miller",
  "mic-archive/index.html#mic-39"
 ],
 [
  "2019-04-11",
  "Open Mic #40 · Quaint Devices",
  "mic-archive/index.html#mic-40"
 ],
 [
  "2019-05-09",
  "Open Mic #41 · Loopy Bang",
  "mic-archive/index.html#mic-41"
 ],
 [
  "2019-06-13",
  "Open Mic #42 · Katytarika Bartel",
  "mic-archive/index.html#mic-42"
 ],
 [
  "2019-07-11",
  "Open Mic #43 · Conor Ryan Hennessy",
  "mic-archive/index.html#mic-43"
 ],
 [
  "2019-08-08",
  "Open Mic #44 · Noelle Micarelli",
  "mic-archive/index.html#mic-44"
 ],
 [
  "2019-09-08",
  "Civic study hang",
  "civic-events/index.html"
 ],
 [
  "2019-09-12",
  "Open Mic #45 · Tysk Tysk Task",
  "mic-archive/index.html#mic-45"
 ],
 [
  "2019-10-06",
  "MCtheProfessor.GOV · Lecture #6 · Berklee College of Music",
  "mctheprofessor/index.html#show-2019-10-06"
 ],
 [
  "2019-10-10",
  "Open Mic #46 · Shay Park",
  "mic-archive/index.html#mic-46"
 ],
 [
  "2019-11-14",
  "Open Mic #47 · Moe",
  "mic-archive/index.html#mic-47"
 ],
 [
  "2019-12-12",
  "Open Mic #48 · lucas coeruleus",
  "mic-archive/index.html#mic-48"
 ],
 [
  "2020-01-09",
  "Open Mic #49 · Levi Cain",
  "mic-archive/index.html#mic-49"
 ],
 [
  "2020-01-17",
  "Baby Gig #15 · Book Club, formerly Spaghetti Nightmare (now Goth House)",
  "baby-gigs/index.html#gig-15"
 ],
 [
  "2020-02-13",
  "Open Mic #50 · The Peppermints",
  "mic-archive/index.html#mic-50"
 ],
 [
  "2020-03-07",
  "Baby Gig #16 · Book Club, formerly Spaghetti Nightmare (now Goth House)",
  "baby-gigs/index.html#gig-16"
 ],
 [
  "2020-03-26",
  "Open Mic #50.1",
  "mic-archive/index.html#mic-50.1"
 ],
 [
  "2020-04-02",
  "Open Mic #50.2",
  "mic-archive/index.html#mic-50.2"
 ],
 [
  "2020-04-16",
  "Open Mic #50.3",
  "mic-archive/index.html#mic-50.3"
 ],
 [
  "2020-04-30",
  "Open Mic #50.4",
  "mic-archive/index.html#mic-50.4"
 ],
 [
  "2020-05-14",
  "Open Mic #50.5",
  "mic-archive/index.html#mic-50.5"
 ],
 [
  "2020-05-28",
  "Open Mic #50.6",
  "mic-archive/index.html#mic-50.6"
 ],
 [
  "2020-06-11",
  "Open Mic #50.7",
  "mic-archive/index.html#mic-50.7"
 ],
 [
  "2020-06-25",
  "Open Mic #50.8",
  "mic-archive/index.html#mic-50.8"
 ],
 [
  "2020-07-09",
  "Open Mic #50.9",
  "mic-archive/index.html#mic-50.9"
 ],
 [
  "2020-07-23",
  "Open Mic #50.10",
  "mic-archive/index.html#mic-50.10"
 ],
 [
  "2020-08-06",
  "Open Mic #50.11",
  "mic-archive/index.html#mic-50.11"
 ],
 [
  "2020-08-20",
  "Open Mic #50.12",
  "mic-archive/index.html#mic-50.12"
 ],
 [
  "2020-09-03",
  "Open Mic #50.13",
  "mic-archive/index.html#mic-50.13"
 ],
 [
  "2020-09-17",
  "Open Mic #50.14",
  "mic-archive/index.html#mic-50.14"
 ],
 [
  "2020-10-01",
  "Open Mic #50.15",
  "mic-archive/index.html#mic-50.15"
 ],
 [
  "2020-10-15",
  "Open Mic #50.16 · FAMILY NIGHT",
  "mic-archive/index.html#mic-50.16"
 ],
 [
  "2020-10-29",
  "Open Mic #50.17 · COSTUME BALL #1",
  "mic-archive/index.html#mic-50.17"
 ],
 [
  "2020-11-12",
  "Open Mic #50.18",
  "mic-archive/index.html#mic-50.18"
 ],
 [
  "2020-12-10",
  "Open Mic #50.19 · Wishlist Season",
  "mic-archive/index.html#mic-50.19"
 ],
 [
  "2020-12-19",
  "Winter Gala",
  "winter-gala/index.html#gala-2020"
 ],
 [
  "2021-01-07",
  "Open Mic #50.20 · Flight or Visibility",
  "mic-archive/index.html#mic-50.20"
 ],
 [
  "2021-01-21",
  "Open Mic #50.21 · Brian Huntress",
  "mic-archive/index.html#mic-50.21"
 ],
 [
  "2021-02-04",
  "Open Mic #50.22 · Ava Sophia",
  "mic-archive/index.html#mic-50.22"
 ],
 [
  "2021-02-18",
  "Open Mic #50.23 · Beany Tuesday",
  "mic-archive/index.html#mic-50.23"
 ],
 [
  "2021-03-04",
  "Open Mic #50.24 · Aznjujube",
  "mic-archive/index.html#mic-50.24"
 ],
 [
  "2021-03-18",
  "Open Mic #50.25 · Nasir Rakim (no show)",
  "mic-archive/index.html#mic-50.25"
 ],
 [
  "2021-04-01",
  "Open Mic #50.26 · Daft Punk Reunion",
  "mic-archive/index.html#mic-50.26"
 ],
 [
  "2021-04-15",
  "Open Mic #50.27 · Nasir Rakim",
  "mic-archive/index.html#mic-50.27"
 ],
 [
  "2021-04-29",
  "Open Mic #50.28 · Julian K. Jarboe",
  "mic-archive/index.html#mic-50.28"
 ],
 [
  "2021-05-13",
  "Open Mic #50.29 · anxiety superstar",
  "mic-archive/index.html#mic-50.29"
 ],
 [
  "2021-05-27",
  "Open Mic #50.30 · OHFENFEN (pre-recorded)",
  "mic-archive/index.html#mic-50.30"
 ],
 [
  "2021-06-10",
  "Open Mic #50.31 · Lewis Morris",
  "mic-archive/index.html#mic-50.31"
 ],
 [
  "2021-06-24",
  "Open Mic #50.32 · Hunny Bunny",
  "mic-archive/index.html#mic-50.32"
 ],
 [
  "2021-06-29",
  "Baby Gig #17 · The Bear Cages (Franklin Park, Jamaica Plain, Boston)",
  "baby-gigs/index.html#gig-17"
 ],
 [
  "2021-07-08",
  "Open Mic #50.33 · Opposable",
  "mic-archive/index.html#mic-50.33"
 ],
 [
  "2021-07-22",
  "Open Mic #50.34 · Wendy Eisenberg",
  "mic-archive/index.html#mic-50.34"
 ],
 [
  "2021-08-05",
  "Open Mic #50.35 · T.TB (Joey)",
  "mic-archive/index.html#mic-50.35"
 ],
 [
  "2021-08-19",
  "Open Mic #50.36 · garbagewitch",
  "mic-archive/index.html#mic-50.36"
 ],
 [
  "2021-09-02",
  "Open Mic #50.37 · Nomad Jasmine",
  "mic-archive/index.html#mic-50.37"
 ],
 [
  "2021-09-16",
  "Open Mic #50.38",
  "mic-archive/index.html#mic-50.38"
 ],
 [
  "2021-09-30",
  "Open Mic #50.39 · Rilla Force",
  "mic-archive/index.html#mic-50.39"
 ],
 [
  "2021-10-14",
  "Open Mic #50.40 · C.J. Red Mouth",
  "mic-archive/index.html#mic-50.40"
 ],
 [
  "2021-10-27",
  "Open Mic #50.41 · COSTUME BALL #2",
  "mic-archive/index.html#mic-50.41"
 ],
 [
  "2021-11-11",
  "Open Mic #50.42 · Ximena",
  "mic-archive/index.html#mic-50.42"
 ],
 [
  "2021-12-09",
  "Winter Gala",
  "winter-gala/index.html#gala-2021"
 ],
 [
  "2022-01-08",
  "Caper Tapes, Vol. 1 · Twitch premiere",
  "flyers/index.html#fly-caper"
 ],
 [
  "2022-01-13",
  "Open Mic #50.43",
  "mic-archive/index.html#mic-50.43"
 ],
 [
  "2022-02-03",
  "Open Mic #50.44 · Banti Buli",
  "mic-archive/index.html#mic-50.44"
 ],
 [
  "2022-02-24",
  "Open Mic #50.45 · Chris Lee-Rodriguez",
  "mic-archive/index.html#mic-50.45"
 ],
 [
  "2022-03-17",
  "Open Mic #50.46 · Suzie Rzecznik & Nate Tucker",
  "mic-archive/index.html#mic-50.46"
 ],
 [
  "2022-04-07",
  "Open Mic #50.47 · Northstar Duo",
  "mic-archive/index.html#mic-50.47"
 ],
 [
  "2022-04-28",
  "Open Mic #50.48 · Soft K",
  "mic-archive/index.html#mic-50.48"
 ],
 [
  "2022-05-19",
  "Open Mic #50.49 · Yotzeret Sheydim",
  "mic-archive/index.html#mic-50.49"
 ],
 [
  "2022-06-16",
  "Open Mic #50.50 · Miss Bones",
  "mic-archive/index.html#mic-50.50"
 ],
 [
  "2022-07-07",
  "Open Mic #50.51 · Malt Schlitzmann",
  "mic-archive/index.html#mic-50.51"
 ],
 [
  "2022-07-28",
  "Open Mic #50.52",
  "mic-archive/index.html#mic-50.52"
 ],
 [
  "2022-09-08",
  "Open Mic #50.53",
  "mic-archive/index.html#mic-50.53"
 ],
 [
  "2022-10-13",
  "Open Mic #50.54 · Virtual Bird",
  "mic-archive/index.html#mic-50.54"
 ],
 [
  "2022-11-10",
  "Open Mic #50.55 · Seth Hanson",
  "mic-archive/index.html#mic-50.55"
 ],
 [
  "2022-12-08",
  "Open Mic #50.56 · Ragu",
  "mic-archive/index.html#mic-50.56"
 ],
 [
  "2022-12-16",
  "Winter Gala",
  "winter-gala/index.html#gala-2022"
 ],
 [
  "2023-01-12",
  "Open Mic #50.57",
  "mic-archive/index.html#mic-50.57"
 ],
 [
  "2023-02-09",
  "Open Mic #50.58",
  "mic-archive/index.html#mic-50.58"
 ],
 [
  "2023-03-09",
  "Open Mic #50.59",
  "mic-archive/index.html#mic-50.59"
 ],
 [
  "2023-03-18",
  "Baby Gig #18 · Goth House (Allston)",
  "baby-gigs/index.html#gig-18"
 ],
 [
  "2023-04-13",
  "Open Mic #50.60",
  "mic-archive/index.html#mic-50.60"
 ],
 [
  "2023-05-11",
  "Open Mic #50.61",
  "mic-archive/index.html#mic-50.61"
 ],
 [
  "2023-06-08",
  "Open Mic #50.62",
  "mic-archive/index.html#mic-50.62"
 ],
 [
  "2023-07-13",
  "Open Mic #50.63",
  "mic-archive/index.html#mic-50.63"
 ],
 [
  "2023-08-10",
  "Open Mic #50.64",
  "mic-archive/index.html#mic-50.64"
 ],
 [
  "2023-09-14",
  "Open Mic #50.65",
  "mic-archive/index.html#mic-50.65"
 ],
 [
  "2023-10-12",
  "Open Mic #50.66",
  "mic-archive/index.html#mic-50.66"
 ],
 [
  "2023-11-09",
  "Open Mic #50.67",
  "mic-archive/index.html#mic-50.67"
 ],
 [
  "2023-12-14",
  "Open Mic #50.68",
  "mic-archive/index.html#mic-50.68"
 ],
 [
  "2023-12-16",
  "Winter Gala",
  "winter-gala/index.html#gala-2023"
 ],
 [
  "2024-01-11",
  "Open Mic #50.69",
  "mic-archive/index.html#mic-50.69"
 ],
 [
  "2024-02-08",
  "Open Mic #50.70",
  "mic-archive/index.html#mic-50.70"
 ],
 [
  "2024-03-09",
  "MCtheProfessor.GOV · Lecture #7 · The Greenroom · Somerville, MA",
  "mctheprofessor/index.html#show-2024-03-09"
 ],
 [
  "2024-03-14",
  "Open Mic #50.71",
  "mic-archive/index.html#mic-50.71"
 ],
 [
  "2024-04-11",
  "Open Mic #50.72",
  "mic-archive/index.html#mic-50.72"
 ],
 [
  "2024-04-19",
  "MCtheProfessor.GOV · Lecture #7 (reprise) · Boshi’s Place · New York City",
  "mctheprofessor/index.html#show-2024-04-19"
 ],
 [
  "2024-05-09",
  "Open Mic #50.73",
  "mic-archive/index.html#mic-50.73"
 ],
 [
  "2024-06-13",
  "Open Mic #50.74",
  "mic-archive/index.html#mic-50.74"
 ],
 [
  "2024-08-08",
  "Open Mic #50.75",
  "mic-archive/index.html#mic-50.75"
 ],
 [
  "2024-09-12",
  "Open Mic #50.76",
  "mic-archive/index.html#mic-50.76"
 ],
 [
  "2024-10-10",
  "Open Mic #50.77 · Sami Martasian",
  "mic-archive/index.html#mic-50.77"
 ],
 [
  "2024-11-21",
  "Open Mic #50.78",
  "mic-archive/index.html#mic-50.78"
 ],
 [
  "2024-12-12",
  "Open Mic #50.79",
  "mic-archive/index.html#mic-50.79"
 ],
 [
  "2024-12-14",
  "Winter Gala",
  "winter-gala/index.html#gala-2024"
 ],
 [
  "2025-01-09",
  "Open Mic #50.80",
  "mic-archive/index.html#mic-50.80"
 ],
 [
  "2025-02-13",
  "Open Mic #50.81",
  "mic-archive/index.html#mic-50.81"
 ],
 [
  "2025-03-13",
  "Open Mic #50.82",
  "mic-archive/index.html#mic-50.82"
 ],
 [
  "2025-04-10",
  "Open Mic #50.83",
  "mic-archive/index.html#mic-50.83"
 ],
 [
  "2025-05-08",
  "Open Mic #50.84",
  "mic-archive/index.html#mic-50.84"
 ],
 [
  "2025-06-12",
  "Open Mic #50.85",
  "mic-archive/index.html#mic-50.85"
 ],
 [
  "2025-07-10",
  "Open Mic #50.86",
  "mic-archive/index.html#mic-50.86"
 ],
 [
  "2025-08-06",
  "First Show #1 with Judy and Souha · 8:30 pm",
  "first-shows/index.html#first-show"
 ],
 [
  "2025-08-21",
  "Open Mic #50.87",
  "mic-archive/index.html#mic-50.87"
 ],
 [
  "2025-09-11",
  "Open Mic #50.88",
  "mic-archive/index.html#mic-50.88"
 ],
 [
  "2025-10-09",
  "Open Mic #50.89",
  "mic-archive/index.html#mic-50.89"
 ],
 [
  "2025-11-13",
  "Open Mic #50.90",
  "mic-archive/index.html#mic-50.90"
 ],
 [
  "2025-12-13",
  "Winter Gala",
  "winter-gala/index.html#gala-2025"
 ],
 [
  "2026-01-15",
  "Open Mic #50.91",
  "mic-archive/index.html#mic-50.91"
 ],
 [
  "2026-02-12",
  "Open Mic #50.92",
  "mic-archive/index.html#mic-50.92"
 ],
 [
  "2026-03-12",
  "Open Mic #50.93",
  "mic-archive/index.html#mic-50.93"
 ],
 [
  "2026-04-09",
  "Open Mic #50.94",
  "mic-archive/index.html#mic-50.94"
 ],
 [
  "2026-05-14",
  "Open Mic #50.95",
  "mic-archive/index.html#mic-50.95"
 ],
 [
  "2026-06-11",
  "Open Mic #50.96",
  "mic-archive/index.html#mic-50.96"
 ],
 [
  "2026-07-09",
  "Open Mic #50.97",
  "mic-archive/index.html#mic-50.97"
 ],
 [
  "2026-08-13",
  "Open Mic #50.98",
  "mic-archive/index.html#mic-50.98"
 ],
 [
  "2026-09-10",
  "Open Mic #50.99",
  "mic-archive/index.html#mic-50.99"
 ],
 [
  "2026-10-08",
  "Open Mic #50.100",
  "mic-archive/index.html#mic-50.100"
 ],
 [
  "2026-11-12",
  "Open Mic #50.101",
  "mic-archive/index.html#mic-50.101"
 ],
 [
  "2026-12-10",
  "Open Mic #50.102",
  "mic-archive/index.html#mic-50.102"
 ],
 [
  "2026-12-12",
  "Winter Gala",
  "winter-gala/index.html#gala-2026"
 ],
 [
  "2027-03-07",
  "Baby Gig #19 · The Green Room (Union Square, Somerville)",
  "baby-gigs/index.html#gig-19"
 ],
 [
  "2027-04-01",
  "Baby Gig #20 · Venue TBD",
  "baby-gigs/index.html#gig-20"
 ]
];

(() => {
  const zone = 'America/New_York';
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:zone}).format(new Date());
  const monthOf = date => date.slice(0,7);
  const dateFor = key => new Date(key+'T12:00:00Z');
  const format = (key,options) => dateFor(key).toLocaleDateString('en-US',{timeZone:zone,...options});
  const calendar = document.querySelector('#calendar');
  const month = calendar.querySelector('input');
  const agenda = calendar.querySelector('.agenda');
  const grid = calendar.querySelector('.month-grid');
  const stamp = d => d.toISOString().slice(0,10);
  function shift(key,n) {
    const d = dateFor(key+'-01');
    d.setUTCMonth(d.getUTCMonth()+n);
    return monthOf(stamp(d));
  }
  // Only project the next three regular slots. Never backfill the historical log.
  const events = [...cityEvents];
  for(let i=0, added=0;i<6 && added<3;i++){
    const key = shift(monthOf(today),i);
    const d = dateFor(key+'-01');
    d.setUTCDate(8+(4-d.getUTCDay()+7)%7);
    const day = stamp(d);
    if(day<today || cityEvents.some(([date,title])=>monthOf(date)===key && title.startsWith('Open Mic'))) continue;
    events.push([day,'Open Mic · 7:30 p.m. ET','open-mic/index.html',true]);
    added++;
  }
  events.sort((a,b)=>a[0].localeCompare(b[0]));
  const next = events.find(([day])=>day>=today);
  function render(key) {
    if(!key || key<month.min || key>month.max){month.value=month.dataset.current;return}
    month.value = month.dataset.current = key;
    calendar.querySelector('[data-prev-month]').disabled = key===month.min;
    calendar.querySelector('[data-next-month]').disabled = key===month.max;
    calendar.querySelector('h2').textContent = format(key+'-01',{month:'long',year:'numeric'});
    grid.replaceChildren();
    agenda.replaceChildren();
    const first = dateFor(key+'-01');
    const count = new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
    for(const name of ['Su','Mo','Tu','We','Th','Fr','Sa']){
      const b=document.createElement('b'); b.textContent=name; grid.append(b);
    }
    for(let i=1;i<=count;i++){
      const day=key+'-'+String(i).padStart(2,'0');
      const listings=events.filter(row=>row[0]===day);
      const cell=document.createElement(listings.length?'a':'span');
      cell.textContent=i;
      if(i===1) cell.style.gridColumnStart=first.getUTCDay()+1;
      if(day===today) cell.setAttribute('aria-current','date');
      if(listings.length){
        cell.href='#day-'+day;
        cell.className=day<today?'past':'';
        cell.setAttribute('aria-label',day+' '+listings.map(row=>row[1]).join(', '));
      }
      grid.append(cell);
      listings.forEach(([date,title,url,tentative],idx)=>{
        const item=document.createElement('li');
        if(!idx){item.id='day-'+date;item.tabIndex=-1}
        if(day<today)item.className='past';
        const when=document.createElement('b');
        when.textContent=format(date,{weekday:'short',month:'short',day:'numeric'})+' · '+(tentative?'Tentative':day<today?'Past':day===today?'Today':'Upcoming');
        const a=document.createElement('a');
        a.href=new URL(url,document.querySelector('.brand').href);
        a.textContent=title+' ↗︎';
        item.append(when,a);agenda.append(item);
      });
    }
    calendar.querySelector('.empty-month').hidden=!!agenda.children.length;
  }
  month.min=monthOf(events[0][0]);
  month.max=shift(monthOf(today),12);
  if(monthOf(events.at(-1)[0])>month.max)month.max=monthOf(events.at(-1)[0]);
  month.onchange=()=>render(month.value);
  calendar.querySelector('[data-prev-month]').onclick=()=>render(shift(month.value,-1));
  calendar.querySelector('[data-next-month]').onclick=()=>render(shift(month.value,1));
  calendar.querySelector('[data-today]').onclick=()=>render(monthOf(today));
  calendar.querySelector('[data-upcoming]').onclick=()=>render(monthOf(next?.[0]||today));
  calendar.hidden=false;
  const hashDay=location.hash.slice(5);
  render(events.some(row=>row[0]===hashDay)?monthOf(hashDay):monthOf(next?.[0]||today));
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();

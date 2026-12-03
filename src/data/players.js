import { norm } from "../lib/names.js";
import { TEAMS, TEAM_BYES } from "../lib/league.js";

// Built-in player list — Top 350 overall (FantasyPros multi-format avg + injury/handcuff adj)
// Average of FantasyPros expert consensus rank_ave across PPR, Half-PPR, and Standard draft rankings
// Generated 2026-12-03T16:19:18.161Z · 350 players · ordered by adjusted consensus rank
export const RAW_DB = [
  ["Jahmyr Gibbs","RB","DET"], // 1 · avg 1.33
  ["Bijan Robinson","RB","ATL"], // 2 · avg 3.00
  ["Jaxon Smith-Njigba","WR","SEA"], // 3 · avg 5.33
  ["Amon-Ra St. Brown","WR","DET"], // 4 · avg 5.67
  ["Christian McCaffrey","RB","SF"], // 5 · avg 7.33
  ["Jonathan Taylor","RB","IND"], // 6 · avg 8.33
  ["CeeDee Lamb","WR","DAL"], // 7 · avg 9.67
  ["Justin Jefferson","WR","MIN"], // 8 · avg 10.33
  ["A.J. Brown","WR","NE"], // 9 · avg 11.33
  ["James Cook III","RB","BUF"], // 10 · avg 11.33
  ["Ja'Marr Chase","WR","CIN"], // 11 · avg 2.00 · adj +12
  ["Drake London","WR","ATL"], // 12 · avg 14.33
  ["Nico Collins","WR","HOU"], // 13 · avg 14.33
  ["Chase Brown","RB","CIN"], // 14 · avg 15.00
  ["Puka Nacua","WR","LAR"], // 15 · avg 3.67 · adj +12
  ["Saquon Barkley","RB","PHI"], // 16 · avg 16.00
  ["De'Von Achane","RB","MIA"], // 17 · avg 19.00
  ["Trey McBride","TE","ARI"], // 18 · avg 19.33
  ["Chris Olave","WR","NO"], // 19 · avg 19.67
  ["George Pickens","WR","DAL"], // 20 · avg 19.67
  ["Davante Adams","WR","LAR"], // 21 · avg 47.67 · adj -28
  ["Kenneth Walker III","RB","KC"], // 22 · avg 20.00
  ["Derrick Henry","RB","BAL"], // 23 · avg 22.00
  ["Omarion Hampton","RB","LAC"], // 24 · avg 22.00
  ["Josh Allen","QB","BUF"], // 25 · avg 24.33
  ["DeVonta Smith","WR","PHI"], // 26 · avg 24.67
  ["Malik Nabers","WR","NYG"], // 27 · avg 24.67
  ["Rashee Rice","WR","KC"], // 28 · avg 30.33
  ["Colston Loveland","TE","CHI"], // 29 · avg 31.00
  ["Lamar Jackson","QB","BAL"], // 30 · avg 31.00
  ["Javonte Williams","RB","DAL"], // 31 · avg 34.33
  ["Brock Bowers","TE","LV"], // 32 · avg 34.67
  ["Kyren Williams","RB","LAR"], // 33 · avg 35.00
  ["Tee Higgins","WR","CIN"], // 34 · avg 35.00
  ["Jaylen Waddle","WR","DEN"], // 35 · avg 36.67
  ["Drake Maye","QB","NE"], // 36 · avg 37.67
  ["Ladd McConkey","WR","LAC"], // 37 · avg 38.00
  ["Garrett Wilson","WR","NYJ"], // 38 · avg 38.33
  ["Tetairoa McMillan","WR","CAR"], // 39 · avg 39.33
  ["Zay Flowers","WR","BAL"], // 40 · avg 28.00 · adj +12
  ["Travis Etienne Jr.","RB","NO"], // 41 · avg 43.33
  ["Joe Burrow","QB","CIN"], // 42 · avg 44.67
  ["D'Andre Swift","RB","CHI"], // 43 · avg 47.00
  ["Ashton Jeanty","RB","LV"], // 44 · avg 26.00 · adj +22
  ["Breece Hall","RB","NYJ"], // 45 · avg 37.00 · adj +12
  ["Luther Burden III","WR","CHI"], // 46 · avg 49.00
  ["Terry McLaurin","WR","WAS"], // 47 · avg 49.33
  ["Jameson Williams","WR","DET"], // 48 · avg 49.67
  ["Bucky Irving","RB","TB"], // 49 · avg 52.00
  ["DJ Moore","WR","BUF"], // 50 · avg 52.67
  ["Emeka Egbuka","WR","TB"], // 51 · avg 41.00 · adj +12
  ["Jeremiyah Love","RB","ARI"], // 52 · avg 41.33 · adj +12
  ["Christian Watson","WR","GB"], // 53 · avg 54.33
  ["Jalen Hurts","QB","PHI"], // 54 · avg 54.33
  ["Cam Skattebo","RB","NYG"], // 55 · avg 55.33
  ["David Montgomery","RB","HOU"], // 56 · avg 55.67
  ["Quinshon Judkins","RB","CLE"], // 57 · avg 56.67
  ["Jayden Daniels","QB","WAS"], // 58 · avg 60.00
  ["Parker Washington","WR","JAC"], // 59 · avg 60.67
  ["Rome Odunze","WR","CHI"], // 60 · avg 60.67
  ["Jadarian Price","RB","SEA"], // 61 · avg 61.33
  ["Mike Evans","WR","SF"], // 62 · avg 63.00
  ["Bhayshul Tuten","RB","JAC"], // 63 · avg 63.33
  ["Tyler Warren","TE","IND"], // 64 · avg 52.33 · adj +12
  ["Caleb Williams","QB","CHI"], // 65 · avg 64.67
  ["Rhamondre Stevenson","RB","NE"], // 66 · avg 66.67
  ["Justin Herbert","QB","LAC"], // 67 · avg 68.67
  ["Marvin Harrison Jr.","WR","HOU"], // 68 · avg 68.67
  ["Jaylen Warren","RB","PIT"], // 69 · avg 70.00
  ["Trevor Lawrence","QB","JAC"], // 70 · avg 70.00
  ["Carnell Tate","WR","TEN"], // 71 · avg 73.00
  ["TreVeyon Henderson","RB","NE"], // 72 · avg 73.33
  ["Dak Prescott","QB","DAL"], // 73 · avg 74.33
  ["DK Metcalf","WR","PIT"], // 74 · avg 74.67
  ["Rico Dowdle","RB","PIT"], // 75 · avg 77.33
  ["Brian Thomas Jr.","WR","JAC"], // 76 · avg 78.00
  ["Tony Pollard","RB","TEN"], // 77 · avg 78.33
  ["Chris Godwin Jr.","WR","TB"], // 78 · avg 80.00
  ["Harold Fannin Jr.","TE","CLE"], // 79 · avg 81.33
  ["Kyle Pitts Sr.","TE","ATL"], // 80 · avg 81.33
  ["Tucker Kraft","TE","GB"], // 81 · avg 69.67 · adj +12
  ["Courtland Sutton","WR","DEN"], // 82 · avg 85.00
  ["Jonathon Brooks","RB","CAR"], // 83 · avg 85.33
  ["Quentin Johnston","WR","LAC"], // 84 · avg 85.67
  ["J.K. Dobbins","RB","FA"], // 85 · avg 89.67
  ["Michael Wilson","WR","ARI"], // 86 · avg 90.00
  ["Alec Pierce","WR","IND"], // 87 · avg 90.67
  ["Blake Corum","RB","LAR"], // 88 · avg 91.00
  ["Sam LaPorta","TE","DET"], // 89 · avg 79.67 · adj +12
  ["Chuba Hubbard","RB","CAR"], // 90 · avg 92.33
  ["Brock Purdy","QB","SF"], // 91 · avg 93.33
  ["Bo Nix","QB","DEN"], // 92 · avg 95.67
  ["Stefon Diggs","WR","WAS"], // 93 · avg 97.00
  ["MarShawn Lloyd","RB","GB"], // 94 · avg 97.67
  ["Jaxson Dart","QB","NYG"], // 95 · avg 99.33
  ["Jordan Mason","RB","MIN"], // 96 · avg 99.33
  ["RJ Harvey","RB","DEN"], // 97 · avg 99.33
  ["Jayden Reed","WR","GB"], // 98 · avg 100.00
  ["George Kittle","TE","SF"], // 99 · avg 89.33 · adj +12
  ["Patrick Mahomes II","QB","KC"], // 100 · avg 101.67
  ["Jacory Croskey-Merritt","RB","WAS"], // 101 · avg 102.33
  ["Tyler Allgeier","RB","ARI"], // 102 · avg 130.67 · adj -28
  ["Mike Washington Jr.","RB","LV"], // 103 · avg 140.67 · adj -38
  ["Travis Kelce","TE","KC"], // 104 · avg 102.67
  ["Michael Pittman Jr.","WR","PIT"], // 105 · avg 91.00 · adj +12
  ["Jared Goff","QB","DET"], // 106 · avg 103.33
  ["Kenny Gainwell","RB","TB"], // 107 · avg 104.00
  ["Jordan Addison","WR","MIN"], // 108 · avg 104.33
  ["Dalton Kincaid","TE","BUF"], // 109 · avg 105.33
  ["Matthew Stafford","QB","LAR"], // 110 · avg 105.33
  ["Wan'Dale Robinson","WR","TEN"], // 111 · avg 107.33
  ["Josh Downs","WR","KC"], // 112 · avg 97.67 · adj +12
  ["Kyler Murray","QB","MIN"], // 113 · avg 111.00
  ["Rachaad White","RB","WAS"], // 114 · avg 112.33
  ["Dallas Goedert","TE","PHI"], // 115 · avg 113.67
  ["Makai Lemon","WR","PHI"], // 116 · avg 116.00
  ["KC Concepcion Jr.","WR","CLE"], // 117 · avg 116.33
  ["De'Zhaun Stribling","WR","SF"], // 118 · avg 117.00
  ["Jordan Love","QB","GB"], // 119 · avg 118.00
  ["Jakobi Meyers","WR","JAC"], // 120 · avg 118.33
  ["Isaiah Likely","TE","NYG"], // 121 · avg 118.67
  ["Aaron Jones Sr.","RB","MIN"], // 122 · avg 120.33
  ["Baker Mayfield","QB","TB"], // 123 · avg 120.33
  ["Matthew Golden","WR","GB"], // 124 · avg 122.00
  ["Chris Rodriguez Jr.","RB","JAC"], // 125 · avg 123.67
  ["Romeo Doubs","WR","NE"], // 126 · avg 125.67
  ["Xavier Worthy","WR","KC"], // 127 · avg 127.00
  ["Tyler Shough","QB","NO"], // 128 · avg 128.00
  ["Juwan Johnson","TE","NO"], // 129 · avg 128.67
  ["Mark Andrews","TE","BAL"], // 130 · avg 129.00
  ["Jake Ferguson","TE","DAL"], // 131 · avg 129.67
  ["Woody Marks","RB","HOU"], // 132 · avg 130.00
  ["Jalen Coker","WR","CAR"], // 133 · avg 130.67
  ["Malik Willis","QB","MIA"], // 134 · avg 131.67
  ["Braelon Allen","RB","NYJ"], // 135 · avg 161.33 · adj -28
  ["Kyle Monangai","RB","CHI"], // 136 · avg 111.67 · adj +22
  ["Khalil Shakir","WR","BUF"], // 137 · avg 135.33
  ["Jalen McMillan","WR","TB"], // 138 · avg 163.67 · adj -28
  ["Rashid Shaheed","WR","SEA"], // 139 · avg 138.33
  ["Deebo Samuel Sr.","WR","SF"], // 140 · avg 138.67
  ["Jonah Coleman","RB","DEN"], // 141 · avg 139.00
  ["Sam Darnold","QB","SEA"], // 142 · avg 139.00
  ["Tyjae Spears","RB","TEN"], // 143 · avg 139.00
  ["C.J. Stroud","QB","HOU"], // 144 · avg 142.00
  ["Daniel Jones","QB","ATL"], // 145 · avg 143.00
  ["Josh Jacobs","RB","GB"], // 146 · avg 144.00
  ["Keaton Mitchell","RB","LAC"], // 147 · avg 145.00
  ["Tank Bigsby","RB","PHI"], // 148 · avg 146.67
  ["Denzel Boston","WR","CLE"], // 149 · avg 148.67
  ["Tre Tucker","WR","LV"], // 150 · avg 148.67
  ["Brenton Strange","TE","JAC"], // 151 · avg 149.67
  ["Dylan Sampson","RB","CLE"], // 152 · avg 150.00
  ["Hunter Henry","TE","NE"], // 153 · avg 150.67
  ["Chig Okonkwo","TE","WAS"], // 154 · avg 154.67
  ["Cam Ward","QB","TEN"], // 155 · avg 156.67
  ["Dalton Schultz","TE","HOU"], // 156 · avg 157.67
  ["Brian Robinson Jr.","RB","ATL"], // 157 · avg 158.00
  ["Kayshon Boutte","WR","HOU"], // 158 · avg 158.00
  ["Adonai Mitchell","WR","NYJ"], // 159 · avg 159.67
  ["Emmett Johnson","RB","KC"], // 160 · avg 161.00
  ["Dontayvion Wicks","WR","PHI"], // 161 · avg 166.67
  ["Bryce Young","QB","CAR"], // 162 · avg 167.67
  ["Tyrone Tracy Jr.","RB","NYG"], // 163 · avg 169.67
  ["Jalen Nailor","WR","LV"], // 164 · avg 170.33
  ["Ray Davis","RB","BUF"], // 165 · avg 173.67
  ["Terrance Ferguson","TE","LAR"], // 166 · avg 173.67
  ["Jerry Jeudy","WR","CLE"], // 167 · avg 174.00
  ["Jauan Jennings","WR","FA"], // 168 · avg 174.33
  ["Tre' Harris","WR","LAC"], // 169 · avg 174.33
  ["Keenan Allen","WR","SF"], // 170 · avg 178.67
  ["Ryan Flournoy","WR","DAL"], // 171 · avg 179.00
  ["AJ Barner","TE","SEA"], // 172 · avg 181.33
  ["T.J. Hockenson","TE","MIN"], // 173 · avg 181.33
  ["Brandon Aubrey","K","DAL"], // 174 · avg 183.67
  ["Omar Cooper Jr.","WR","NYJ"], // 175 · avg 183.67
  ["Pat Bryant","WR","DEN"], // 176 · avg 184.67
  ["Malik Washington","WR","MIA"], // 177 · avg 187.33
  ["Zach Charbonnet","RB","SEA"], // 178 · avg 154.33 · adj +35
  ["Jacoby Brissett","QB","BAL"], // 179 · avg 190.00
  ["Ka'imi Fairbairn","K","HOU"], // 180 · avg 190.33
  ["Ja'Kobi Lane","WR","BAL"], // 181 · avg 191.00
  ["Cameron Dicker","K","LAC"], // 182 · avg 191.67
  ["Kimani Vidal","RB","LAC"], // 183 · avg 194.33
  ["Kaelon Black","RB","SF"], // 184 · avg 196.00
  ["Calvin Ridley","WR","TEN"], // 185 · avg 196.33
  ["Kenyon Sadiq","TE","NYJ"], // 186 · avg 197.67
  ["Cam Little","K","JAC"], // 187 · avg 198.33
  ["Aaron Rodgers","QB","FA"], // 188 · avg 198.67
  ["Malik Davis","RB","DAL"], // 189 · avg 199.33
  ["Sean Tucker","RB","TB"], // 190 · avg 201.33
  ["Jason Myers","K","SEA"], // 191 · avg 202.33
  ["Alvin Kamara","RB","NO"], // 192 · avg 160.67 · adj +45
  ["Chris Bell","WR","MIA"], // 193 · avg 207.33
  ["Eddy Pineiro","K","SF"], // 194 · avg 208.67
  ["Jaylin Noel","WR","HOU"], // 195 · avg 209.33
  ["Nicholas Singleton","RB","TEN"], // 196 · avg 209.33
  ["Pat Freiermuth","TE","PIT"], // 197 · avg 210.00
  ["Travis Hunter","WR","JAC"], // 198 · avg 212.00
  ["Rashod Bateman","WR","BAL"], // 199 · avg 212.33
  ["Oronde Gadsden II","TE","LAC"], // 200 · avg 212.67
  ["Gunnar Helm","TE","TEN"], // 201 · avg 214.67
  ["Malachi Fields","WR","NYG"], // 202 · avg 215.00
  ["Kaytron Allen","RB","MIA"], // 203 · avg 216.67
  ["Tyler Loop","K","BAL"], // 204 · avg 217.00
  ["Geno Smith","QB","NYJ"], // 205 · avg 218.33
  ["Jake Bates","K","DET"], // 206 · avg 218.67
  ["Najee Harris","RB","FA"], // 207 · avg 219.67
  ["Kendre Miller","RB","DAL"], // 208 · avg 270.00 · adj -50
  ["Isaac TeSlaa","WR","DET"], // 209 · avg 222.33
  ["Justice Hill","RB","BAL"], // 210 · avg 224.33
  ["Cade Otton","TE","TB"], // 211 · avg 225.00
  ["Cooper Kupp","WR","SEA"], // 212 · avg 225.00
  ["George Holani","RB","SEA"], // 213 · avg 226.67
  ["Darnell Mooney","WR","NYG"], // 214 · avg 228.00
  ["Zachariah Branch","WR","ATL"], // 215 · avg 228.00
  ["James Conner","RB","ARI"], // 216 · avg 244.67 · adj -16
  ["Evan McPherson","K","CIN"], // 217 · avg 229.00
  ["Isiah Pacheco","RB","DET"], // 218 · avg 229.00
  ["Cairo Santos","K","CHI"], // 219 · avg 230.00
  ["Chase McLaughlin","K","TB"], // 220 · avg 230.67
  ["Jaylen Wright","RB","MIA"], // 221 · avg 230.67
  ["Greg Dulcich","TE","MIA"], // 222 · avg 233.67
  ["Devaughn Vele","WR","NO"], // 223 · avg 234.00
  ["Kaleb Johnson","RB","GB"], // 224 · avg 234.33
  ["Caleb Douglas","WR","MIA"], // 225 · avg 235.33
  ["Harrison Mevis","K","FA"], // 226 · avg 235.67
  ["Isaiah Davis","RB","NYJ"], // 227 · avg 268.00 · adj -28
  ["Germie Bernard","WR","PIT"], // 228 · avg 241.00
  ["Samaje Perine","RB","CIN"], // 229 · avg 241.67
  ["Andy Borregales","K","NE"], // 230 · avg 242.00
  ["Emanuel Wilson","RB","SEA"], // 231 · avg 246.00
  ["Ted Hurst III","WR","TB"], // 232 · avg 246.00
  ["Evan Engram","TE","DEN"], // 233 · avg 246.67
  ["Troy Franklin","WR","DEN"], // 234 · avg 248.33
  ["Jordyn Tyson","WR","NO"], // 235 · avg 148.67 · adj +100
  ["Chris Brooks","RB","GB"], // 236 · avg 248.67
  ["Fernando Mendoza","QB","LV"], // 237 · avg 250.00
  ["Harrison Butker","K","KC"], // 238 · avg 252.00
  ["Chris Boswell","K","PIT"], // 239 · avg 254.33
  ["Demond Claiborne","RB","MIN"], // 240 · avg 254.33
  ["David Njoku","TE","LAC"], // 241 · avg 255.00
  ["Ollie Gordon II","RB","MIA"], // 242 · avg 257.67
  ["Jack Bech","WR","LV"], // 243 · avg 261.00
  ["Tyquan Thornton","WR","KC"], // 244 · avg 262.67
  ["Colby Parkinson","TE","LAR"], // 245 · avg 263.67
  ["Will Reichard","K","MIN"], // 246 · avg 264.00
  ["Keon Coleman","WR","BUF"], // 247 · avg 252.33 · adj +12
  ["Cyrus Allen","WR","KC"], // 248 · avg 265.00
  ["Ty Johnson","RB","BUF"], // 249 · avg 265.67
  ["Seth McGowan","RB","IND"], // 250 · avg 266.00
  ["Devin Neal","RB","WAS"], // 251 · avg 317.00 · adj -50
  ["Jordan James","RB","SF"], // 252 · avg 267.33
  ["Wil Lutz","K","DEN"], // 253 · avg 268.67
  ["Tank Dell","WR","HOU"], // 254 · avg 269.33
  ["Tua Tagovailoa","QB","FA"], // 255 · avg 270.00
  ["Elic Ayomanor","WR","TEN"], // 256 · avg 271.33
  ["LeQuint Allen Jr.","RB","JAC"], // 257 · avg 271.67
  ["Tory Horton","WR","SEA"], // 258 · avg 272.00
  ["Xavier Legette","WR","CAR"], // 259 · avg 272.67
  ["Chimere Dike","WR","TEN"], // 260 · avg 275.33
  ["Kirk Cousins","QB","MIN"], // 261 · avg 275.33
  ["Mason Taylor","TE","NYJ"], // 262 · avg 278.00
  ["Marvin Mims Jr.","WR","DEN"], // 263 · avg 280.33
  ["Deshaun Watson","QB","CLE"], // 264 · avg 281.00
  ["Kyle Williams","WR","NE"], // 265 · avg 281.67
  ["Brashard Smith","RB","KC"], // 266 · avg 283.00
  ["Michael Penix Jr.","QB","ATL"], // 267 · avg 272.00 · adj +12
  ["Elijah Sarratt","WR","BAL"], // 268 · avg 286.00
  ["DJ Giddens","RB","IND"], // 269 · avg 286.33
  ["Theo Johnson","TE","NYG"], // 270 · avg 286.67
  ["Shedeur Sanders","QB","CLE"], // 271 · avg 287.33
  ["Devin Singletary","RB","NYG"], // 272 · avg 290.00
  ["Andrei Iosivas","WR","CIN"], // 273 · avg 292.33
  ["Hollywood Brown","WR","FA"], // 274 · avg 294.33
  ["Adam Randall","RB","BAL"], // 275 · avg 295.00
  ["Darius Slayton","WR","FA"], // 276 · avg 295.33
  ["Christian Kirk","WR","SF"], // 277 · avg 296.67
  ["Mike Gesicki","TE","CIN"], // 278 · avg 296.67
  ["Emari Demercado","RB","HOU"], // 279 · avg 297.00
  ["Eli Stowers","TE","PHI"], // 280 · avg 298.33
  ["Mack Hollins","WR","NE"], // 281 · avg 299.33
  ["DeMario Douglas","WR","NE"], // 282 · avg 300.67
  ["Skyler Bell","WR","BUF"], // 283 · avg 300.67
  ["Darren Waller","TE","CAR"], // 284 · avg 303.00
  ["Michael Mayer","TE","LV"], // 285 · avg 305.33
  ["Isaiah Bond","WR","CLE"], // 286 · avg 306.33
  ["Tahj Brooks","RB","CIN"], // 287 · avg 306.33
  ["Jaydon Blue","RB","FA"], // 288 · avg 307.33
  ["Jahan Dotson","WR","ATL"], // 289 · avg 309.33
  ["Charlie Kolar","TE","LAC"], // 290 · avg 309.67
  ["Trevor Etienne","RB","CAR"], // 291 · avg 311.00
  ["Audric Estime","RB","NO"], // 292 · avg 312.00
  ["Will Shipley","RB","PHI"], // 293 · avg 312.33
  ["Tez Johnson","WR","TB"], // 294 · avg 341.67 · adj -28
  ["Jake Tonges","TE","SF"], // 295 · avg 315.33
  ["Jacob Saylors","RB","DET"], // 296 · avg 317.00
  ["Darnell Washington","TE","PIT"], // 297 · avg 317.33
  ["Jaleel McLaughlin","RB","LAC"], // 298 · avg 317.33
  ["Isaac Guerendo","RB","SF"], // 299 · avg 318.00
  ["Elijah Arroyo","TE","SEA"], // 300 · avg 322.00
  ["Kareem Hunt","RB","FA"], // 301 · avg 323.67
  ["Xavier Hutchinson","WR","HOU"], // 302 · avg 323.67
  ["Bryce Lance","WR","NO"], // 303 · avg 326.00
  ["Jalen Tolbert","WR","MIA"], // 304 · avg 327.00
  ["Jarquez Hunter","RB","FA"], // 305 · avg 327.00
  ["Oscar Delp","TE","NO"], // 306 · avg 327.67
  ["Jake Elliott","K","PHI"], // 307 · avg 329.33
  ["Kendrick Bourne","WR","ARI"], // 308 · avg 332.33
  ["Carson Beck","QB","ARI"], // 309 · avg 334.33
  ["Jerome Ford","RB","ARI"], // 310 · avg 334.67
  ["Cole Kmet","TE","CHI"], // 311 · avg 335.67
  ["Dawson Knox","TE","BUF"], // 312 · avg 336.00
  ["Brandon Aiyuk","WR","WAS"], // 313 · avg 336.67
  ["Charlie Smyth","K","NO"], // 314 · avg 338.00
  ["Joshua Palmer","WR","BUF"], // 315 · avg 338.00
  ["Tyreek Hill","WR","FA"], // 316 · avg 340.00
  ["Eli Raridon","TE","NE"], // 317 · avg 340.33
  ["Roschon Johnson","RB","CHI"], // 318 · avg 340.33
  ["Erick All Jr.","TE","CIN"], // 319 · avg 340.67
  ["Olamide Zaccheaus","WR","ATL"], // 320 · avg 342.00
  ["Bam Knight","RB","ARI"], // 321 · avg 343.67
  ["Malik Benson","WR","LV"], // 322 · avg 346.33
  ["Tyler Higbee","TE","LAR"], // 323 · avg 346.67
  ["Zavion Thomas","WR","CHI"], // 324 · avg 348.00
  ["Brenen Thompson","WR","LAC"], // 325 · avg 348.33
  ["Tyler Bass","K","BUF"], // 326 · avg 350.00
  ["Treylon Burks","WR","WAS"], // 327 · avg 350.67
  ["Trey Smack","K","GB"], // 328 · avg 354.00
  ["Roman Wilson","WR","PIT"], // 329 · avg 354.67
  ["Noah Gray","TE","KC"], // 330 · avg 355.00
  ["Luke McCaffrey","WR","WAS"], // 331 · avg 357.33
  ["KaVontae Turpin","WR","DAL"], // 332 · avg 357.67
  ["Jalen Royals","WR","KC"], // 333 · avg 359.00
  ["Kalif Raymond","WR","CHI"], // 334 · avg 360.67
  ["Mac Jones","QB","SF"], // 335 · avg 360.67
  ["J.J. McCarthy","QB","NYG"], // 336 · avg 361.00
  ["Sione Vaki","RB","DET"], // 337 · avg 364.33
  ["Konata Mumpfield","WR","LAR"], // 338 · avg 365.33
  ["Max Klare","TE","LAR"], // 339 · avg 366.33
  ["Odell Beckham Jr.","WR","MIN"], // 340 · avg 366.67
  ["Raheim Sanders","RB","CLE"], // 341 · avg 366.67
  ["Eli Heidenreich","RB","PIT"], // 342 · avg 367.00
  ["Cedric Tillman","WR","NO"], // 343 · avg 367.67
  ["Ja'Tavion Sanders","TE","CAR"], // 344 · avg 367.67
  ["Justin Fields","QB","KC"], // 345 · avg 371.33
  ["Rasheen Ali","RB","BAL"], // 346 · avg 371.67
  ["Jordan Whittington","WR","LAR"], // 347 · avg 401.33 · adj -28
  ["Joe Mixon","RB","FA"], // 348 · avg 375.33
  ["Kevin Coleman Jr.","WR","MIA"], // 349 · avg 375.33
  ["Noah Fant","TE","NO"], // 350 · avg 377.00
];

export const DEF_NAMES = {
  ARI:"Cardinals", ATL:"Falcons", BAL:"Ravens", BUF:"Bills", CAR:"Panthers", CHI:"Bears",
  CIN:"Bengals", CLE:"Browns", DAL:"Cowboys", DEN:"Broncos", DET:"Lions", GB:"Packers",
  HOU:"Texans", IND:"Colts", JAX:"Jaguars", KC:"Chiefs", LV:"Raiders", LAC:"Chargers",
  LAR:"Rams", MIA:"Dolphins", MIN:"Vikings", NE:"Patriots", NO:"Saints", NYG:"Giants",
  NYJ:"Jets", PHI:"Eagles", PIT:"Steelers", SF:"49ers", SEA:"Seahawks", TB:"Buccaneers",
  TEN:"Titans", WAS:"Commanders",
};
export const PLAYER_DB = [
  ...RAW_DB,
  ...TEAMS.map((t) => [`${DEF_NAMES[t]} D/ST`, "DEF", t]),
].map(([name, pos, team], i) => ({ id: `db${i}`, name, pos, team, bye: TEAM_BYES[team] }));

/* ---------- estimated auction values (12-team, $200; DB is roughly rank-ordered) ---------- */
export const POS_LISTS = {};
PLAYER_DB.forEach((p) => { (POS_LISTS[p.pos] = POS_LISTS[p.pos] || []).push(p); });
export const POS_RANK = {};
Object.values(POS_LISTS).forEach((list) => list.forEach((p, i) => { POS_RANK[norm(p.name)] = i + 1; }));
export const OVERALL_RANK = {};
RAW_DB.forEach(([name], i) => { OVERALL_RANK[norm(name)] = i + 1; }); // 1–350 consensus board order (1QB)

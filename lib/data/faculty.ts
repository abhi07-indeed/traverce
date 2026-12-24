import { encodePlaceId, FLOORS } from "@/lib/maps/floors";
import type { FloorKey } from "@/lib/maps/types";

export interface FacultyCabinSource {
  floor: number | null;
  room: string;
  professors: string[];
  designation?: string;
}

export interface FacultyCabin extends FacultyCabinSource {
  mapStatus: "available" | "to_be_updated";
  destination?: string;
  destinationLabel?: string;
}

const HOD_NODE_BY_CLUSTER: Record<string, string> = {
  A: "OFFICE_HOD",
  B: "OFFICE_HOD_C2",
  C: "OFFICE_HOD_C3",
  D: "OFFICE_HOD_C4",
  E: "OFFICE_HOD_C5",
};

const source: FacultyCabinSource[] = [
  {
    "floor": 2,
    "room": "S-204",
    "professors": [
      "Dr. Shubha Rao V"
    ],
    "designation": "Prof & Head Cluster B"
  },
  {
    "floor": 2,
    "room": "S-205",
    "professors": [
      "Mahalakshmi Manasa P",
      "Chaitra S P",
      "Kanchana M Dixit"
    ]
  },
  {
    "floor": 2,
    "room": "S-206",
    "professors": [
      "Samhitha S B",
      "Vanishree",
      "Akshatha G"
    ]
  },
  {
    "floor": 2,
    "room": "S-207",
    "professors": [
      "Manasa M",
      "Thejaswini D",
      "Amrutha Varshini A S"
    ]
  },
  {
    "floor": 2,
    "room": "S-208",
    "professors": [
      "Roopashree C S",
      "Dr. Shwetha K S",
      "Rashmi Basavaraj Paruti"
    ]
  },
  {
    "floor": 2,
    "room": "S-209",
    "professors": [
      "Dr. Adarsha Sagar H V",
      "Dr. Priyanka Chandrashekhar Hiremath",
      "Megavalli M"
    ]
  },
  {
    "floor": 2,
    "room": "S-210",
    "professors": [
      "Praveen N",
      "Nanditha R M",
      "D Chaitra"
    ]
  },
  {
    "floor": 2,
    "room": "S-212",
    "professors": [
      "Mohan M"
    ]
  },
  {
    "floor": 2,
    "room": "S-213",
    "professors": [
      "Anita Harish Kenchannavar",
      "Dr. Birajdar Priyanka Ashok"
    ]
  },
  {
    "floor": 2,
    "room": "S-215",
    "professors": [
      "Ananya S G",
      "Rachana M S",
      "Dr. Sarkunavathi A",
      "Muthurani N H"
    ]
  },
  {
    "floor": 2,
    "room": "S-216",
    "professors": [
      "Dr. Rajeshwari B S",
      "Dr. Shashikala"
    ]
  },
  {
    "floor": 2,
    "room": "S-217",
    "professors": [
      "Basavaraj Jakkali",
      "Dr. Selva Kumar S"
    ]
  },
  {
    "floor": 2,
    "room": "S-218",
    "professors": [
      "Supreeth S",
      "Dr. Sarala D V",
      "Rohith Vaidya K"
    ]
  },
  {
    "floor": 2,
    "room": "S-219",
    "professors": [
      "Megha J",
      "Anusha S",
      "Leelavathi B"
    ]
  },
  {
    "floor": 2,
    "room": "S-220",
    "professors": [
      "Sonika Sharma D",
      "Mayanka Gupta"
    ]
  },
  {
    "floor": 2,
    "room": "S-221",
    "professors": [
      "Geetha N",
      "Rashmi H"
    ]
  },
  {
    "floor": 2,
    "room": "S-222",
    "professors": [
      "Dr. Nandhini Vineeth",
      "Dr. K Panimozhi"
    ]
  },
  {
    "floor": 2,
    "room": "S-226",
    "professors": [
      "Sindhoor N"
    ]
  },
  {
    "floor": 3,
    "room": "S-301",
    "professors": [
      "Harish V Mekali",
      "Smt. Shrisha M R"
    ]
  },
  {
    "floor": 3,
    "room": "S-302",
    "professors": [
      "Smt. K Sujatha",
      "Dr. Kiran Bailey"
    ]
  },
  {
    "floor": 3,
    "room": "S-303",
    "professors": [
      "Dr. Poornima G"
    ]
  },
  {
    "floor": 3,
    "room": "S-304",
    "professors": [
      "Smt. Sanjana T",
      "Smt. Bhavana H T"
    ]
  },
  {
    "floor": 3,
    "room": "S-305",
    "professors": [
      "Dr. Seshachalam D"
    ]
  },
  {
    "floor": 3,
    "room": "S-306",
    "professors": [
      "Dr. Siddappaji"
    ]
  },
  {
    "floor": 3,
    "room": "S-307",
    "professors": [
      "Dr. Lalitha S",
      "Dr. Archana H R"
    ]
  },
  {
    "floor": 3,
    "room": "S-308",
    "professors": [
      "Dr. Madhusudhan K N",
      "Dr. Kalpana R"
    ]
  },
  {
    "floor": 3,
    "room": "S-309",
    "professors": [
      "Dr. Hemavathi",
      "Pooja A P"
    ]
  },
  {
    "floor": 3,
    "room": "S-310",
    "professors": [
      "...Prith Kumar",
      "Eesha D"
    ]
  },
  {
    "floor": 3,
    "room": "S-311",
    "professors": [
      "Smt. Ashwini V",
      "Smt. Sowmya Sunkara"
    ]
  },
  {
    "floor": 3,
    "room": "S-312",
    "professors": [
      "Dr. K R Sudhindra",
      "Dr. Surendra H H"
    ]
  },
  {
    "floor": 3,
    "room": "S-313",
    "professors": [
      "Dr. Arathi R Shankar",
      "Dr. Jayanthi K Murthy"
    ]
  },
  {
    "floor": 3,
    "room": "S-314",
    "professors": [
      "Dr. K P Lakshmi"
    ],
    "designation": "Professor & HOD ECE"
  },
  {
    "floor": 3,
    "room": "S-315",
    "professors": [
      "Dr. M N Suma",
      "Dr. Veena N Hegde"
    ]
  },
  {
    "floor": 3,
    "room": "S-316",
    "professors": [
      "Smt. Monika Sharma D",
      "Dr. Veena M B"
    ]
  },
  {
    "floor": 3,
    "room": "S-317",
    "professors": [
      "Smt. Shaila V Hegde",
      "Geeta"
    ]
  },
  {
    "floor": 3,
    "room": "S-318",
    "professors": [
      "Dr. C Gururaj",
      "Dr. R Jayagowri"
    ]
  },
  {
    "floor": 3,
    "room": "S-321",
    "professors": [
      "Dr. H N Latha",
      "Smt. R C Radha"
    ]
  },
  {
    "floor": 3,
    "room": "S-322",
    "professors": [
      "Dr. Karthikeya G S",
      "Dr. Feroz Morab"
    ]
  },
  {
    "floor": 3,
    "room": "S-323",
    "professors": [
      "Dr. Maligi Anantha Sunil",
      "Dr. Shivkumar M"
    ]
  },
  {
    "floor": 3,
    "room": "S-324",
    "professors": [
      "Dr. Rajanikanth K N"
    ]
  },
  {
    "floor": 3,
    "room": "S-325",
    "professors": [
      "Dr. Geetishree Mishra"
    ]
  },
  {
    "floor": 3,
    "room": "S-327",
    "professors": [
      "Jyoti Ravikkumar"
    ]
  },
  {
    "floor": 4,
    "room": "S-401",
    "professors": [
      "Pradeep S",
      "Saritha A N"
    ]
  },
  {
    "floor": 4,
    "room": "S-402",
    "professors": [
      "Vikranth B M",
      "Syed Akram"
    ]
  },
  {
    "floor": 4,
    "room": "S-403",
    "professors": [
      "Sheetal V A",
      "Dr. Bhavani K"
    ]
  },
  {
    "floor": 4,
    "room": "S-404",
    "professors": [
      "Rekha G S",
      "Antara R C",
      "Surabhi S",
      "Monisha G B"
    ]
  },
  {
    "floor": 4,
    "room": "S-405",
    "professors": [
      "Dr. Latha N R"
    ]
  },
  {
    "floor": 4,
    "room": "S-407",
    "professors": [
      "Dr. Namratha M",
      "Swathi Sridharan",
      "Srushti C S",
      "Shreevatsa D S"
    ]
  },
  {
    "floor": 4,
    "room": "S-408",
    "professors": [
      "Sandhya A Kulkarni",
      "Ramya K M",
      "Shruti Hegdekar"
    ]
  },
  {
    "floor": 4,
    "room": "S-409",
    "professors": [
      "Dr. Seema Patil",
      "Shravya A R",
      "Sushma D",
      "Shruthi K",
      "Vishala G"
    ]
  },
  {
    "floor": 4,
    "room": "S-410",
    "professors": [
      "Amruta",
      "Namitha S J",
      "Pooja Ahuja S"
    ]
  },
  {
    "floor": 4,
    "room": "S-411",
    "professors": [
      "Dr. Umadevi V"
    ]
  },
  {
    "floor": 4,
    "room": "S-412",
    "professors": [
      "Dr. Jyothi S Nayak"
    ]
  },
  {
    "floor": 4,
    "room": "S-413",
    "professors": [
      "Madhavi R P",
      "Dr. Roopashree S"
    ]
  },
  {
    "floor": 4,
    "room": "S-414",
    "professors": [
      "Dr. G Varaprasad",
      "Dr. Kayarvizhy N"
    ]
  },
  {
    "floor": 4,
    "room": "S-415",
    "professors": [
      "Dr. Kavitha Sooda"
    ]
  },
  {
    "floor": 4,
    "room": "S-416",
    "professors": [
      "Prashant Koparde",
      "Dr. Laxman Singh",
      "Amith Pradhaan"
    ]
  },
  {
    "floor": 4,
    "room": "S-417",
    "professors": [
      "Dr. Naresh E",
      "Dr. Raghavendra C K"
    ]
  },
  {
    "floor": 4,
    "room": "S-420",
    "professors": [
      "Rajeshwari Madli",
      "Lakshmi Neelima",
      "Dr. Prameetha Pai",
      "Sunayana S",
      "Anusha V (new)",
      "S R Sheetal"
    ]
  },
  {
    "floor": 4,
    "room": "S-421",
    "professors": [
      "Radhika A D",
      "Sowmya T",
      "Dr. Sneha S Bagalkot",
      "Ambuja K",
      "Sneha P"
    ]
  },
  {
    "floor": 4,
    "room": "S-425",
    "professors": [
      "Rezni S"
    ]
  },
  {
    "floor": 5,
    "room": "S-501",
    "professors": [
      "Dr. R Ashok Kumar"
    ]
  },
  {
    "floor": 5,
    "room": "S-502",
    "professors": [
      "Dr. P Jayarekha"
    ]
  },
  {
    "floor": 5,
    "room": "S-503",
    "professors": [
      "Dr. Shambhavi B R"
    ]
  },
  {
    "floor": 5,
    "room": "S-504",
    "professors": [
      "Dr. H S Guruprasad"
    ]
  },
  {
    "floor": 5,
    "room": "S-505",
    "professors": [
      "Dr. Mahalakshmi B S",
      "Dr. Preetha S"
    ]
  },
  {
    "floor": 5,
    "room": "S-506",
    "professors": [
      "Dr. Shobha T"
    ]
  },
  {
    "floor": 5,
    "room": "S-507",
    "professors": [
      "Rajeshwari K",
      "Dr. Anitha H M"
    ]
  },
  {
    "floor": 5,
    "room": "S-508",
    "professors": [
      "Harini S",
      "Dr. Roopa R"
    ]
  },
  {
    "floor": 5,
    "room": "S-509",
    "professors": [
      "Monisha H M",
      "Dr. Nalina V"
    ]
  },
  {
    "floor": 5,
    "room": "S-510",
    "professors": [
      "Dr. Shubha Rao V"
    ]
  },
  {
    "floor": 5,
    "room": "S-511",
    "professors": [
      "Dr. Nalini M K",
      "Dr. Swetha P C"
    ]
  },
  {
    "floor": 5,
    "room": "S-512",
    "professors": [
      "Dr. Radhika K R"
    ]
  },
  {
    "floor": 5,
    "room": "S-513",
    "professors": [
      "Manjula S",
      "Sreevidya B S"
    ]
  },
  {
    "floor": 5,
    "room": "S-514",
    "professors": [
      "Dr. Sheela S V"
    ]
  },
  {
    "floor": 5,
    "room": "S-516",
    "professors": [
      "Rashmi K B",
      "Dr. Sreelatha R"
    ]
  },
  {
    "floor": 5,
    "room": "S-517",
    "professors": [
      "Dr. Mamatha K R",
      "Dr. Vanishri Arun"
    ]
  },
  {
    "floor": 5,
    "room": "S-521",
    "professors": [
      "Dr. Sudhamani M V"
    ]
  },
  {
    "floor": 5,
    "room": "S-522",
    "professors": [
      "Divyashree S",
      "Arpitha"
    ]
  },
  {
    "floor": 5,
    "room": "FR-502",
    "professors": [
      "Dr. Ashok Kumar N",
      "Prof. Puneeth R",
      "Prof. Amaresha K",
      "Prof. Sunil",
      "Prof. Madhunandana H M",
      "Prof. Vamshi M Jois"
    ]
  },
  {
    "floor": 5,
    "room": "FR-518",
    "professors": [
      "Dr. Ambika P R",
      "Dr. Nagarathna C R"
    ]
  },
  {
    "floor": 5,
    "room": "FR-519",
    "professors": [
      "Dr. Vishruth B G"
    ]
  },
  {
    "floor": 5,
    "room": "FR-524",
    "professors": [
      "Dr. Dakshayini M"
    ],
    "designation": "Professor & HOD MEL"
  },
  {
    "floor": 5,
    "room": "NBA Record Room",
    "professors": [
      "Prof. Ranjini H",
      "Prof. Shreya R",
      "Prof. Vaishnavi R"
    ]
  },
  {
    "floor": 7,
    "room": "FR-702",
    "professors": [
      "Dr. Monika P",
      "Prof. Swapna Subhash B"
    ]
  },
  {
    "floor": 7,
    "room": "FR-703",
    "professors": [
      "Prof. Spoorthi G S"
    ]
  },
  {
    "floor": 7,
    "room": "FR-704",
    "professors": [
      "Dr. Jahnavi S",
      "Prof. Maithri K"
    ]
  },
  {
    "floor": 7,
    "room": "FR-705",
    "professors": [
      "Prof. Swaroop B M",
      "Dr. Sandeep Varma N"
    ]
  },
  {
    "floor": 7,
    "room": "FR-706",
    "professors": [
      "Prof. Varsha R",
      "Prof. Supriya P"
    ]
  },
  {
    "floor": 7,
    "room": "FR-707",
    "professors": [
      "Prof. Lavanya B Koppal",
      "Dr. Seemanthini K"
    ]
  },
  {
    "floor": 7,
    "room": "FR-709",
    "professors": [
      "Prof. Suma T N",
      "Prof. Suprity Chakraborty"
    ]
  },
  {
    "floor": 7,
    "room": "FR-711",
    "professors": [
      "Prof. Asha G",
      "Prof. Amitha S"
    ]
  },
  {
    "floor": 7,
    "room": "FR-712",
    "professors": [
      "Prof. Syeeda Mujeebunnisa",
      "Dr. Shailashree K S"
    ]
  },
  {
    "floor": 7,
    "room": "FR-714",
    "professors": [
      "Dr. Prasad G R"
    ]
  },
  {
    "floor": 7,
    "room": "FR-715",
    "professors": [
      "Prof. Bhavyashree H L",
      "Prof. Shridevi A Desai",
      "Prof. Yashaswini B M",
      "Prof. Spoorti Admani"
    ]
  },
  {
    "floor": 7,
    "room": "FR-716",
    "professors": [
      "Prof. Yashaswi R",
      "Prof. Priyanka N",
      "Prof. Rutuparna N",
      "Prof. Nida Mohammadi"
    ]
  },
  {
    "floor": 7,
    "room": "FR-717",
    "professors": [
      "Prof. Upeksha Prasad G",
      "Prof. Renuka Devi K",
      "Prof. Prakruthi Pande",
      "Prof. Panchami P M"
    ]
  },
  {
    "floor": null,
    "room": "FR-01",
    "professors": [
      "Sangeetha S"
    ]
  },
  {
    "floor": null,
    "room": "FR-02",
    "professors": [
      "Dr. Renukadevi M N"
    ]
  },
  {
    "floor": null,
    "room": "FR-03",
    "professors": [
      "Tejashwini A G",
      "Medha Gourayya"
    ]
  },
  {
    "floor": null,
    "room": "MEL-SR 01",
    "professors": [
      "Dr. Gowrishankar"
    ]
  }
];

const ROOM_NODE_ALIASES: Record<string, string> = {
  "FR-518": "S_518",
  "FR-519": "S_519",
  "FR-524": "S_524",
  "NBA Record Room": "NBA_RECORD_ROOM",
};

function floorKeyFor(floor: number | null): FloorKey | undefined {
  if (floor === 2) return "floor2";
  if (floor === 4) return "floor4";
  if (floor === 5) return "floor5";
  return undefined;
}

export const FACULTY_CABINS: FacultyCabin[] = source.map((cabin) => {
  const floorKey = floorKeyFor(cabin.floor);
  const nodeId = ROOM_NODE_ALIASES[cabin.room] ?? cabin.room.replaceAll("-", "_");
  const nodes = floorKey ? FLOORS[floorKey].nodes : [];
  const cluster = cabin.designation?.match(/Cluster ([A-E])/i)?.[1].toUpperCase();
  const hodNodeId = cluster ? HOD_NODE_BY_CLUSTER[cluster] : undefined;
  const clusterHodNode =
    floorKey && hodNodeId
      ? nodes.find(([id, , type]) => id === hodNodeId && type === "office")
      : undefined;
  const mapNode =
    nodes.find(([id, , type]) => id === nodeId && type === "s_room") ??
    nodes.find(([, label, type]) => label === cabin.room && type === "s_room");
  const destinationNodeId = mapNode?.[0] ?? clusterHodNode?.[0];
  const destinationLabel = clusterHodNode?.[1];
  const destination =
    floorKey && destinationNodeId
      ? encodePlaceId(floorKey, destinationNodeId)
      : undefined;

  return {
    ...cabin,
    destination,
    destinationLabel,
    mapStatus: destination ? "available" : "to_be_updated",
  };
});

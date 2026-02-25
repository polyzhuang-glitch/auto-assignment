import { useState, useMemo } from "react";

// ── 1,958 records · 93 files · Aug + Sep + Oct + Nov + Dec 2025 ─────────────

const ALL_JOBS = [
  {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10"},
  {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10"},
  {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10"},
  {comm:"18-62-9006",job:"Bypass Valve R62",kits:"25-18-0380",ats:"A10"},
  {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10"},
  {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10"},
  {comm:"18-44-6213",job:"Charging Check",kits:"25-18-0260",ats:"A10"},
  {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10"},
  {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10"},
  {comm:"18-62-8360",job:"D-4 Dryer",kits:"25-18-1800",ats:"A10"},
  {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10"},
  {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10"},
  {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10"},
  {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10"},
  {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10"},
  {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10"},
  {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10"},
  {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10"},
  {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10"},
  {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10"},
  {comm:"18-46-1503",job:"Horn Magnet Valve",kits:"25-18-0084",ats:"A10"},
  {comm:"18-68-6079",job:"Horn Mag 6079",kits:"25-18-1220",ats:"A10"},
  {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10"},
  {comm:"18-62-9404",job:"Horn Mag 9404",kits:"25-18-1220",ats:"A10"},
  {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10"},
  {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10"},
  {comm:"18-68-8888",job:"J-1 414 Relay 8888",kits:"25-18-0340",ats:"A10"},
  {comm:"18-68-8981",job:"J-1 4-14 Relay Wabco 8981",kits:"25-18-1590",ats:"A10"},
  {comm:"JD",job:"JD (Job Duty)",kits:"",ats:"A24"},
  {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10"},
  {comm:"18-42-5472",job:"KM-6 Vent Grey No-Pin",kits:"18-68-0430",ats:"A10"},
  {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10"},
  {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10"},
  {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10"},
  {comm:"18-42-4787",job:"Load Sensor 4787",kits:"25-18-0440",ats:"A10"},
  {comm:"18-62-8700",job:"Load Sensor w/ Arm 8700",kits:"25-18-0440/25-18-1160",ats:"A10"},
  {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10"},
  {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10"},
  {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10"},
  {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10"},
  {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10"},
  {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10"},
  {comm:"18-68-0113",job:"Silver 37.5 Magnet Valve",kits:"25-18-0113",ats:"A10"},
  {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10"},
  {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10"},
  {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10"},
  {comm:"18-42-3365",job:"Var Load Grey/Black 3365",kits:"25-18-0602",ats:"A10"},
  {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10"},
  {comm:"18-42-4503",job:"Var Load A-Car 4503",kits:"25-18-0601",ats:"A10"},
  {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10"},
  {comm:"18-68-6089",job:"Var Load Service 6089",kits:"25-18-0600",ats:"A10"},
  {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10"},
];

// Worker historical job preferences (comm# → count), from 1,958 records across 93 files
const WORKER_TOPS = {
  "ALI, A":[
    {comm:"18-62-8360",job:"D-4 Dryer",kits:"25-18-1800",ats:"A10",count:47},
  ],
  "BLYAKHEROV":[
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:14},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:14},
    {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10",count:9},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:9},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:8},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:2},
  ],
  "BRONSHTEYN, B.":[
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:8},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:7},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:6},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:5},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:5},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:4},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:4},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:4},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:4},
  ],
  "FAZLIDDINOV":[
    {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10",count:11},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:10},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:6},
    {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10",count:6},
    {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10",count:6},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:5},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:4},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:4},
  ],
  "HAFEZ ,G":[
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:32},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:19},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:14},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:12},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:6},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:4},
    {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10",count:3},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:1},
  ],
  "HOI,K":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:13},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:11},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:11},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:9},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:7},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:6},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:6},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:4},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10",count:3},
  ],
  "KOVALOV":[],
  "KREUTZ, Z":[
    {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10",count:24},
    {comm:"JD",job:"JD (Job Duty)",kits:"",ats:"A24",count:15},
    {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10",count:12},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:6},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:3},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:1},
  ],
  "KRUKOVSKIY":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:17},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:11},
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:7},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:5},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:5},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:5},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:5},
    {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10",count:5},
    {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10",count:4},
    {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10",count:3},
  ],
  "KYAZIMOV, P":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:18},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:11},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:9},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:7},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10",count:3},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:3},
  ],
  "MAKHSUDOV, U":[],
  "MAKHSUDOV,O":[
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:8},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:6},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:6},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:5},
    {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10",count:4},
    {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10",count:3},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:3},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:3},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:3},
  ],
  "MALINNIKOV,S":[
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:20},
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:1},
  ],
  "MOHAMMED,S":[
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:23},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:6},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:5},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:5},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:5},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:3},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:3},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:2},
  ],
  "NOVOGREBELSKY":[],
  "POLENTARUTTI, R":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:22},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:15},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:8},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:7},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:7},
    {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10",count:6},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:5},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:3},
    {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10",count:2},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:2},
  ],
  "ROMANOV,A":[
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:58},
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:12},
    {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10",count:1},
  ],
  "SILOV,V":[
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:51},
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:12},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:4},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:3},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:3},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:2},
    {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10",count:1},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:1},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:1},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:1},
  ],
  "TCHEREVATENKO":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:21},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:12},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:11},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:9},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:7},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:7},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:4},
    {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10",count:2},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:2},
  ],
  "TONIYEVICH":[
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:33},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:10},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:8},
    {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:4},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:3},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:3},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:3},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:2},
  ],
  "TRETYAK":[
    {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10",count:12},
    {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10",count:9},
    {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10",count:5},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:3},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:3},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:2},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:2},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:2},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:1},
    {comm:"18-62-9404",job:"Horn Mag 9404",kits:"25-18-1220",ats:"A10",count:1},
  ],
  "VINOKUR,I":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:31},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:16},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:14},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:6},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:6},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:2},
    {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10",count:2},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:2},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:2},
    {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10",count:1},
  ],
  "ZELENKO,O":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:13},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:8},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:5},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:3},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:3},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:3},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:2},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:2},
  ],
};
const ALL_WORKERS = Object.keys(WORKER_TOPS).sort();
const STATUS_OPTIONS = ["SICK","VACATION","SUSPENDED","HOL / BDAY","OTO","PLD","SCHOOL","MATEREAL/UTILITY","CTA COVERAGE","AWOL","PAT/MAT"];
const STATUS_ATS = {SICK:"A20",VACATION:"A21",SUSPENDED:"A38","HOL / BDAY":"A22",OTO:"A53",PLD:"A47",SCHOOL:"A08","PAT/MAT":"A89"};
const isStatus = j => !j || STATUS_OPTIONS.some(s => j.toUpperCase().includes(s.toUpperCase())) || j.toUpperCase().includes("UTILITY");

// ── Smart matching: given available workers + available jobs, best-fit assign ─
// Multiple workers CAN share the same job (e.g. 3 people on brake valves)
function smartMatch(workers, availableJobs) {
  const jobComms = new Set(availableJobs.map(j => j.comm));

  // For each worker, find their ranked eligible jobs from today's available list
  const workerEligible = workers.map(name => {
    const tops = (WORKER_TOPS[name] || []).filter(t => jobComms.has(t.comm));
    return { name, eligible: tops };
  });

  // Assign each worker their #1 preferred available job (sharing allowed)
  const results = workerEligible.map(({ name, eligible }) => {
    if (eligible.length > 0) {
      const best = eligible[0];
      return { name, job: best.job, comm: best.comm, kits: best.kits, ats: best.ats, count: best.count, auto: true, absent: false };
    }
    return { name, job: "", comm: "", kits: "", ats: "A10", count: 0, auto: false, absent: false };
  });

  return results;
}

export default function App() {
  const [step, setStep] = useState(1); // 1=workers, 2=jobs, 3=review
  const [selWorkers, setSelWorkers] = useState([]);
  const [jobQty, setJobQty] = useState({});       // comm -> quantity available today
  const [statusMap, setStatusMap] = useState({}); // worker -> status if absent
  const [assignments, setAssignments] = useState([]);
  const [wFilter, setWFilter] = useState("");
  const [jFilter, setJFilter] = useState("");
  const [histW, setHistW] = useState(ALL_WORKERS[0]);
  const [editIdx, setEditIdx] = useState(null);
  const [editVal, setEditVal] = useState({});
  const [pickerIdx, setPickerIdx] = useState(null);
  const [pickerSearch, setPickerSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState("main"); // main | history

  const showToast = (msg, type="ok") => { setToast({msg,type}); setTimeout(()=>setToast(null),2600); };

  const toggleWorker = w => setSelWorkers(p => p.includes(w) ? p.filter(x=>x!==w) : [...p,w]);

  const setWorkerStatus = (w, s) => {
    setStatusMap(p => ({...p, [w]: s}));
    if (!selWorkers.includes(w)) setSelWorkers(p => [...p, w]);
  };
  const clearStatus = w => setStatusMap(p => { const n={...p}; delete n[w]; return n; });

  const presentWorkers = selWorkers.filter(w => !statusMap[w]);
  const absentWorkers = selWorkers.filter(w => statusMap[w]);

  // Expand jobQty into a flat list of slots: [{comm, job, kits, ats}, ...] with repeats
  const availableSlots = useMemo(() => {
    const slots = [];
    for (const [comm, qty] of Object.entries(jobQty)) {
      if (qty <= 0) continue;
      const j = ALL_JOBS.find(x => x.comm === comm);
      if (!j) continue;
      for (let i = 0; i < qty; i++) slots.push({...j});
    }
    return slots;
  }, [jobQty]);

  const totalSlots = Object.values(jobQty).reduce((a,b)=>a+b,0);

  const doMatch = () => {
    if (!presentWorkers.length) { showToast("Select present workers first","err"); return; }
    if (!totalSlots) { showToast("Set job quantities first","err"); return; }
    // Build a set of available comms for matching
    const availableJobsList = ALL_JOBS.filter(j => (jobQty[j.comm]||0) > 0);
    const matched = smartMatch(presentWorkers, availableJobsList);
    const absentRows = absentWorkers.map(w => ({
      name:w, job:statusMap[w], comm:statusMap[w], kits:"", ats:STATUS_ATS[statusMap[w]]||"A10", count:0, auto:true, absent:true
    }));
    setAssignments([...matched, ...absentRows]);
    setStep(3);
    showToast(`Matched ${matched.filter(a=>a.job).length} of ${presentWorkers.length} workers`);
  };

  const startEdit = i => { setEditIdx(i); setEditVal({...assignments[i]}); };
  const saveEdit = () => {
    const u=[...assignments]; u[editIdx]={...editVal,auto:false};
    setAssignments(u); setEditIdx(null); showToast("Saved");
  };
  const applyJob = (i,j) => {
    const u=[...assignments];
    u[i]={...u[i],job:j.job,comm:j.comm,kits:j.kits,ats:j.ats,auto:false,absent:false};
    setAssignments(u); setPickerIdx(null); setPickerSearch("");
  };
  const applyStatus = (i,s) => {
    const u=[...assignments];
    u[i]={...u[i],job:s,comm:s,kits:"",ats:STATUS_ATS[s]||"A10",auto:false,absent:true};
    setAssignments(u); setPickerIdx(null); setPickerSearch("");
  };
  const remove = i => setAssignments(p => p.filter((_,x)=>x!==i));

  const working = assignments.filter(a=>!isStatus(a.job));
  const absent  = assignments.filter(a=>isStatus(a.job));

  const pickerTops = pickerIdx!=null ? (WORKER_TOPS[assignments[pickerIdx]?.name]||[]) : [];
  const pickerJobs = useMemo(()=>ALL_JOBS.filter(j=>j.job.toLowerCase().includes(pickerSearch.toLowerCase())||j.comm.toLowerCase().includes(pickerSearch.toLowerCase())),[pickerSearch]);
  const histTops = WORKER_TOPS[histW]||[];

  const filteredWorkers = ALL_WORKERS.filter(w=>w.toLowerCase().includes(wFilter.toLowerCase()));
  const filteredJobs = ALL_JOBS.filter(j=>j.job.toLowerCase().includes(jFilter.toLowerCase())||j.comm.toLowerCase().includes(jFilter.toLowerCase()));

  return (
    <div style={{minHeight:"100vh",background:"#07090f",color:"#cdd6f4",fontFamily:"'Courier New',monospace"}}>
      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0d1117}::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:3px}
        .tab{background:none;border:none;cursor:pointer;padding:10px 20px;font-family:inherit;font-size:11px;letter-spacing:2px;text-transform:uppercase;border-bottom:2px solid transparent;transition:all .2s}
        .tab.on{color:#89b4fa;border-bottom-color:#89b4fa}.tab.off{color:#313244}.tab.off:hover{color:#6c7086}
        .step{display:flex;align-items:center;gap:10px;padding:10px 18px;border-radius:3px;cursor:pointer;transition:all .15s;border:1px solid}
        .step.active{border-color:#89b4fa;background:#0e1e3a}.step.done{border-color:#a6e3a1;background:#0e2d1a;cursor:pointer}.step.todo{border-color:#1e2030;opacity:.5;cursor:default}
        .chip{display:inline-flex;align-items:center;padding:5px 11px;border-radius:2px;cursor:pointer;font-size:11px;transition:all .15s;border:1px solid}
        .chip.sel{background:#1a2d50;border-color:#89b4fa;color:#89b4fa}
        .chip.unsel{background:#0d1117;border-color:#1e2030;color:#313244}
        .chip:hover{border-color:#89b4fa;color:#cdd6f4}
        .chip.abs{background:#3a1020;border-color:#f38ba8;color:#f38ba8}
        .jchip{display:inline-flex;align-items:center;padding:5px 11px;border-radius:2px;cursor:pointer;font-size:11px;transition:all .15s;border:1px solid}
        .jchip.sel{background:#0e2d1a;border-color:#a6e3a1;color:#a6e3a1}
        .jchip.unsel{background:#0d1117;border-color:#1e2030;color:#313244}
        .jchip:hover{border-color:#a6e3a1;color:#cdd6f4}
        .btn{background:none;border:1px solid;cursor:pointer;padding:9px 20px;font-family:inherit;font-size:12px;letter-spacing:2px;text-transform:uppercase;border-radius:2px;transition:all .2s}
        .btn-b{border-color:#89b4fa;color:#89b4fa}.btn-b:hover{background:#89b4fa;color:#07090f}
        .btn-g{border-color:#313244;color:#313244}.btn-g:hover{border-color:#6c7086;color:#cdd6f4}
        .btn-r{border-color:#6a1a30;color:#f38ba8}.btn-r:hover{background:#6a1a30}
        .btn-grn{border-color:#a6e3a1;color:#a6e3a1}.btn-grn:hover{background:#a6e3a1;color:#07090f}
        .sm{padding:3px 9px;font-size:10px}
        .inp{background:#0d1117;border:1px solid #1e2030;color:#cdd6f4;padding:7px 11px;border-radius:2px;font-family:inherit;font-size:11px;outline:none;transition:border-color .2s;width:100%}
        .inp:focus{border-color:#89b4fa}
        .sel-inp{background:#0d1117;border:1px solid #1e2030;color:#cdd6f4;padding:5px 9px;border-radius:2px;font-family:inherit;font-size:11px;outline:none;transition:border-color .2s}
        .sel-inp:focus{border-color:#89b4fa}
        .panel{background:#0d1117;border:1px solid #1e2030;border-radius:3px;padding:16px}
        .row{background:#0d1117;border:1px solid #1e2030;border-radius:3px;padding:11px 14px;margin-bottom:7px;transition:border-color .15s}
        .row:hover{border-color:#2a3f6f}
        .row.ra{border-left:3px solid #89b4fa}.row.rm{border-left:3px solid #a6e3a1}
        .row.rno{border-left:3px solid #f9e2af}.row.rabs{border-left:3px solid #f38ba8;opacity:.75}
        .tag{display:inline-block;padding:2px 7px;border-radius:2px;font-size:10px;letter-spacing:1px}
        .ta{background:#0e1e3a;color:#89b4fa;border:1px solid #1a3a6a}
        .tm{background:#0e2d1a;color:#a6e3a1;border:1px solid #1a5a2a}
        .tn{background:#2a2010;color:#f9e2af;border:1px solid #5a4010}
        .ts{background:#3a1020;color:#f38ba8;border:1px solid #6a1a30}
        .mbg{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:50;display:flex;align-items:center;justify-content:center}
        .modal{background:#0d1117;border:1px solid #89b4fa;border-radius:4px;padding:22px;width:90%;max-width:500px;max-height:85vh;overflow-y:auto}
        .gj{padding:5px 10px;border:1px solid #1e2030;border-radius:2px;font-size:11px;cursor:pointer;transition:all .15s}
        .gj:hover{border-color:#89b4fa;background:#111827}
        .gj-b{border-color:#1a3a6a!important;color:#89b4fa}
        .gj-r{border-color:#6a1a30!important;color:#f38ba8}
        .bar{height:5px;background:#1e2030;border-radius:3px;margin-top:4px}
        .barf{height:100%;border-radius:3px;background:linear-gradient(90deg,#89b4fa,#cba6f7)}
        .statrow{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #0d1117;font-size:11px;letter-spacing:1px}
        .conf-badge{font-size:10px;padding:1px 6px;border-radius:2px;margin-left:6px}
        .conf-hi{background:#0e2d1a;color:#a6e3a1;border:1px solid #1a5a2a}
        .conf-md{background:#1a2d10;color:#f9e2af;border:1px solid #5a4010}
        .conf-lo{background:#1e2030;color:#6c7086;border:1px solid #313244}
      `}</style>

      {/* Toast */}
      {toast && <div style={{position:"fixed",top:16,right:16,zIndex:200,background:toast.type==="err"?"#3a1020":"#0e2d1a",border:`1px solid ${toast.type==="err"?"#f38ba8":"#a6e3a1"}`,color:toast.type==="err"?"#f38ba8":"#a6e3a1",padding:"9px 18px",borderRadius:3,fontSize:12,letterSpacing:1}}>{toast.type==="err"?"✗ ":"✓ "}{toast.msg}</div>}

      {/* Picker Modal */}
      {pickerIdx!=null && (
        <div className="mbg" onClick={()=>{setPickerIdx(null);setPickerSearch("")}}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:12,letterSpacing:2,color:"#89b4fa",marginBottom:14,textTransform:"uppercase"}}>Assign Job — {assignments[pickerIdx]?.name}</div>
            {pickerTops.length>0&&<>
              <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:7}}>History-based ({pickerTops.reduce((a,b)=>a+b.count,0)} records)</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
                {pickerTops.slice(0,7).map((t,i)=><div key={i} className="gj gj-b" onClick={()=>applyJob(pickerIdx,t)}>{t.job} <span style={{color:"#313244",fontSize:9}}>×{t.count}</span></div>)}
              </div>
            </>}
            <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:7}}>Set Status</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
              {STATUS_OPTIONS.map(s=><div key={s} className="gj gj-r" onClick={()=>applyStatus(pickerIdx,s)}>{s}</div>)}
            </div>
            <input className="inp" placeholder="Search all jobs..." value={pickerSearch} onChange={e=>setPickerSearch(e.target.value)} style={{marginBottom:8}}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,maxHeight:150,overflowY:"auto"}}>
              {pickerJobs.map((j,i)=><div key={i} className="gj" onClick={()=>applyJob(pickerIdx,j)}>{j.job} <span style={{color:"#313244",fontSize:9}}>{j.comm}</span></div>)}
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editIdx!=null && (
        <div className="mbg" onClick={()=>setEditIdx(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:12,letterSpacing:2,color:"#89b4fa",marginBottom:18,textTransform:"uppercase"}}>Edit — {assignments[editIdx]?.name}</div>
            {["job","comm","kits","ats"].map(f=>(
              <div key={f} style={{marginBottom:11}}>
                <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>{f}</div>
                <input className="inp" value={editVal[f]||""} onChange={e=>setEditVal({...editVal,[f]:e.target.value})}/>
              </div>
            ))}
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button className="btn btn-b" onClick={saveEdit}>Save</button>
              <button className="btn btn-g" onClick={()=>setEditIdx(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{borderBottom:"1px solid #1e2030",padding:"13px 26px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:16,letterSpacing:4,color:"#89b4fa",fontWeight:"bold",textTransform:"uppercase"}}>▶ GANG 8207 · LBU SMART ASSIGN</div>
          <div style={{fontSize:10,color:"#313244",letterSpacing:2,marginTop:2}}>CONEY ISLAND PNEUMATIC SHOP · RC# 2582 · 1,958 RECORDS · 93 FILES</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className={`tab ${activeTab==="main"?"on":"off"}`} onClick={()=>setActiveTab("main")}>ASSIGN</button>
          <button className={`tab ${activeTab==="history"?"on":"off"}`} onClick={()=>setActiveTab("history")}>HISTORY</button>
        </div>
      </div>

      {/* ════ HISTORY VIEW ════ */}
      {activeTab==="history" && (
        <div style={{padding:"20px 26px",display:"grid",gridTemplateColumns:"200px 1fr",gap:20,maxWidth:1100}}>
          <div className="panel">
            <div style={{fontSize:10,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>Worker</div>
            <div style={{maxHeight:520,overflowY:"auto"}}>
              {ALL_WORKERS.map(w=>(
                <div key={w} onClick={()=>setHistW(w)} style={{padding:"6px 10px",cursor:"pointer",borderRadius:2,marginBottom:3,background:histW===w?"#1a2d50":"transparent",border:`1px solid ${histW===w?"#89b4fa":"transparent"}`,color:histW===w?"#89b4fa":"#45475a",fontSize:11,transition:"all .15s"}}>{w}</div>
              ))}
            </div>
          </div>
          <div className="panel">
            <div style={{fontSize:14,letterSpacing:3,color:"#89b4fa",textTransform:"uppercase",marginBottom:4}}>{histW}</div>
            <div style={{color:"#313244",fontSize:10,letterSpacing:1,marginBottom:16}}>{histTops.reduce((a,b)=>a+b.count,0)} production assignments · {histTops.length} distinct jobs · 93 files</div>
            {histTops.length===0
              ? <div style={{color:"#313244",fontSize:11,lineHeight:2}}>No production job history — typically on utility or special assignment.</div>
              : histTops.map((t,i)=>{
                  const pct=Math.round(t.count/histTops[0].count*100);
                  return (
                    <div key={i} style={{marginBottom:13}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}>
                        <span style={{fontSize:12,color:"#cdd6f4"}}>{t.job}</span>
                        <div style={{display:"flex",gap:8,alignItems:"center"}}>
                          <span style={{fontSize:10,color:"#45475a"}}>{t.comm}</span>
                          <span style={{background:"#1a2d50",color:"#89b4fa",padding:"1px 7px",borderRadius:2,fontSize:10}}>×{t.count}</span>
                        </div>
                      </div>
                      <div className="bar"><div className="barf" style={{width:`${pct}%`}}/></div>
                      {t.kits&&<div style={{fontSize:10,color:"#313244",marginTop:2}}>KITS: {t.kits}</div>}
                    </div>
                  );
                })
            }
          </div>
        </div>
      )}

      {/* ════ MAIN ASSIGN VIEW ════ */}
      {activeTab==="main" && (
        <div style={{padding:"18px 26px",maxWidth:1200}}>

          {/* Step progress bar */}
          <div style={{display:"flex",gap:10,marginBottom:22,alignItems:"center"}}>
            {[
              {n:1,label:"① Select Workers"},
              {n:2,label:"② Today's Jobs"},
              {n:3,label:"③ Review & Edit"},
            ].map(({n,label},i)=>(
              <>
                <div key={n} className={`step ${step===n?"active":step>n?"done":"todo"}`}
                  onClick={()=>{ if(step>n || step===n) setStep(n); }}
                  style={{flex:1}}>
                  <span style={{fontSize:step===n?"#89b4fa":step>n?"#a6e3a1":"#313244",color:step===n?"#89b4fa":step>n?"#a6e3a1":"#45475a",fontWeight:"bold",fontSize:12,letterSpacing:2}}>{label}</span>
                  {step>n&&<span style={{color:"#a6e3a1",marginLeft:"auto",fontSize:11}}>✓</span>}
                </div>
                {i<2&&<div style={{color:"#1e2030",fontSize:16}}>→</div>}
              </>
            ))}
          </div>

          {/* ── STEP 1: WORKERS ── */}
          {step===1 && (
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
              <div className="panel">
                <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>
                  Who is here today? — {selWorkers.length} selected
                </div>
                <input className="inp" placeholder="Filter workers..." value={wFilter} onChange={e=>setWFilter(e.target.value)} style={{marginBottom:10}}/>
                <div style={{display:"flex",flexWrap:"wrap",gap:7,maxHeight:280,overflowY:"auto",marginBottom:10}}>
                  {filteredWorkers.map(w=>(
                    <div key={w}
                      className={`chip ${statusMap[w]?"abs":selWorkers.includes(w)?"sel":"unsel"}`}
                      onClick={()=>{ clearStatus(w); toggleWorker(w); }}>
                      {statusMap[w]?`${w} [${statusMap[w]}]`:selWorkers.includes(w)?"✓ "+w:w}
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button className="btn btn-b sm" onClick={()=>setSelWorkers(ALL_WORKERS)}>ALL</button>
                  <button className="btn btn-g sm" onClick={()=>{setSelWorkers([]);setStatusMap({});}}>CLEAR</button>
                </div>
              </div>

              <div className="panel">
                <div style={{fontSize:11,letterSpacing:2,color:"#f38ba8",textTransform:"uppercase",marginBottom:10}}>
                  Mark Absent / Status
                </div>
                <div style={{fontSize:10,color:"#45475a",marginBottom:12,letterSpacing:1}}>
                  Select a worker on the left, then mark their status below. They'll appear in the final report but won't be assigned a job.
                </div>
                {filteredWorkers.map(w=>(
                  <div key={w} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,padding:"6px 10px",background:statusMap[w]?"#1a0a10":"transparent",border:`1px solid ${statusMap[w]?"#6a1a30":"#1e2030"}`,borderRadius:3}}>
                    <span style={{flex:1,fontSize:11,color:statusMap[w]?"#f38ba8":"#45475a"}}>{w}</span>
                    <select className="sel-inp" value={statusMap[w]||""} onChange={e=>{ if(e.target.value){ setWorkerStatus(w,e.target.value); } else { clearStatus(w); } }} style={{width:140}}>
                      <option value="">— working —</option>
                      {STATUS_OPTIONS.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                ))}
              </div>

              <div style={{gridColumn:"1/-1",display:"flex",alignItems:"center",gap:16}}>
                <button className="btn btn-b" style={{fontSize:14,padding:"12px 30px"}} onClick={()=>{
                  if(!selWorkers.length){showToast("Select workers first","err");return;} setStep(2);
                }}>NEXT: SELECT TODAY'S JOBS →</button>
                <span style={{color:"#313244",fontSize:11,letterSpacing:1}}>
                  {presentWorkers.length} present · {absentWorkers.length} absent
                </span>
              </div>
            </div>
          )}

          {/* ── STEP 2: JOBS ── */}
          {step===2 && (
            <div>
              <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:4}}>
                How many of each job are available today?
              </div>
              <div style={{fontSize:10,color:"#45475a",marginBottom:12,letterSpacing:1}}>
                Use + / − to set the quantity. Each unit can be assigned to a different worker.
              </div>
              <input className="inp" placeholder="Filter jobs / comm#..." value={jFilter} onChange={e=>setJFilter(e.target.value)} style={{marginBottom:12,maxWidth:400}}/>

              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:8,marginBottom:16}}>
                {filteredJobs.map(j => {
                  const qty = jobQty[j.comm] || 0;
                  return (
                    <div key={j.comm} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",border:`1px solid ${qty>0?"#a6e3a1":"#1e2030"}`,borderRadius:3,background:qty>0?"#0a1a0e":"#0d1117",transition:"all .15s"}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:11,color:qty>0?"#a6e3a1":"#6c7086",fontWeight:qty>0?"bold":"normal",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{j.job}</div>
                        <div style={{fontSize:10,color:"#313244"}}>{j.comm}</div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                        <button onClick={()=>setJobQty(p=>({...p,[j.comm]:Math.max(0,(p[j.comm]||0)-1)}))}
                          style={{background:"none",border:"1px solid #313244",color:"#6c7086",width:24,height:24,borderRadius:2,cursor:"pointer",fontFamily:"inherit",fontSize:16,lineHeight:1,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                        <span style={{fontSize:14,fontWeight:"bold",color:qty>0?"#a6e3a1":"#45475a",minWidth:20,textAlign:"center"}}>{qty}</span>
                        <button onClick={()=>setJobQty(p=>({...p,[j.comm]:(p[j.comm]||0)+1}))}
                          style={{background:"none",border:"1px solid #313244",color:"#6c7086",width:24,height:24,borderRadius:2,cursor:"pointer",fontFamily:"inherit",fontSize:16,lineHeight:1,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary strip */}
              {totalSlots > 0 && (
                <div style={{background:"#0a1a0e",border:"1px solid #a6e3a1",borderRadius:3,padding:"10px 14px",marginBottom:14,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
                  <span style={{fontSize:10,color:"#45475a",letterSpacing:1,textTransform:"uppercase"}}>Today:</span>
                  {Object.entries(jobQty).filter(([,q])=>q>0).map(([comm,qty])=>{
                    const j = ALL_JOBS.find(x=>x.comm===comm);
                    return (
                      <span key={comm} style={{background:"#1a3a1a",border:"1px solid #a6e3a1",color:"#a6e3a1",padding:"2px 10px",borderRadius:2,fontSize:11}}>
                        {j?.job} <strong>×{qty}</strong>
                      </span>
                    );
                  })}
                  <span style={{fontSize:10,color:"#45475a",marginLeft:"auto"}}>
                    {totalSlots} total slots · {presentWorkers.length} workers
                  </span>
                </div>
              )}

              <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                <button className="btn btn-grn" style={{fontSize:14,padding:"12px 30px"}} onClick={doMatch}>
                  ⚡ SMART MATCH
                </button>
                <button className="btn btn-g sm" onClick={()=>setStep(1)}>← Back</button>
                <button className="btn btn-g sm" onClick={()=>setJobQty({})}>Clear All</button>
              </div>
            </div>
          )}

          {/* ── STEP 3: REVIEW ── */}
          {step===3 && (
            <div>
              <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center"}}>
                <button className="btn btn-g sm" onClick={()=>setStep(2)}>← Back</button>
                <span style={{color:"#45475a",fontSize:11,letterSpacing:1}}>
                  {working.length} working · {absent.length} absent · {working.filter(a=>!a.job).length} unmatched
                </span>
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
                <div>
                  <div style={{fontSize:11,letterSpacing:2,color:"#89b4fa",textTransform:"uppercase",marginBottom:10}}>Working Today — {working.length}</div>
                  {working.map(a=>{
                    const i=assignments.indexOf(a);
                    const tops=WORKER_TOPS[a.name]||[];
                    const maxC=tops[0]?.count||1;
                    const confPct=a.count?Math.round(a.count/maxC*100):0;
                    const confLabel=confPct>=70?"HIGH":confPct>=30?"MED":a.job?"LOW":"NONE";
                    const confClass=confPct>=70?"conf-hi":confPct>=30?"conf-md":"conf-lo";
                    return (
                      <div key={i} className={`row ${a.auto&&a.job?"ra":a.job?"rm":"rno"}`}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4,flexWrap:"wrap"}}>
                              <span style={{fontSize:13,color:"#cdd6f4",fontWeight:"bold"}}>{a.name}</span>
                              <span className={`tag ${a.auto&&a.job?"ta":a.job?"tm":"tn"}`}>{a.auto&&a.job?"AUTO":a.job?"MANUAL":"UNMATCHED"}</span>
                              {a.job&&<span className={`conf-badge ${confClass}`}>{confLabel} CONF{a.count?` ×${a.count}`:""}</span>}
                            </div>
                            {a.job
                              ? <>
                                  <div style={{color:"#89b4fa",fontSize:12,marginBottom:2}}>{a.job}</div>
                                  {a.comm&&<div style={{color:"#313244",fontSize:10}}>COMM: {a.comm}{a.kits?` · KITS: ${a.kits}`:""}</div>}
                                  {a.count>0&&<div className="bar" style={{width:100,marginTop:4}}><div className="barf" style={{width:`${confPct}%`}}/></div>}
                                </>
                              : <div style={{color:"#f9e2af",fontSize:11}}>⚠ No preferred job available — assign manually</div>
                            }
                          </div>
                          <div style={{display:"flex",gap:5,flexShrink:0,marginLeft:8}}>
                            <button className="btn btn-b sm" onClick={()=>setPickerIdx(i)}>JOB</button>
                            <button className="btn btn-g sm" onClick={()=>startEdit(i)}>EDIT</button>
                            <button className="btn btn-r sm" onClick={()=>remove(i)}>✕</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <div style={{fontSize:11,letterSpacing:2,color:"#f38ba8",textTransform:"uppercase",marginBottom:10}}>Absent / Status — {absent.length}</div>
                  {absent.map(a=>{
                    const i=assignments.indexOf(a);
                    return (
                      <div key={i} className="row rabs">
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <div>
                            <div style={{fontSize:13,color:"#cdd6f4",marginBottom:4,fontWeight:"bold"}}>{a.name}</div>
                            <span className="tag ts">{a.job}</span>
                          </div>
                          <div style={{display:"flex",gap:5}}>
                            <button className="btn btn-b sm" onClick={()=>setPickerIdx(i)}>CHANGE</button>
                            <button className="btn btn-r sm" onClick={()=>remove(i)}>✕</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="panel" style={{marginTop:16}}>
                    <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>Summary</div>
                    {[
                      ["TOTAL WORKERS",assignments.length,"#cdd6f4"],
                      ["PRESENT",working.length,"#89b4fa"],
                      ["MATCHED (AUTO)",working.filter(a=>a.auto&&a.job).length,"#cba6f7"],
                      ["MANUALLY SET",working.filter(a=>!a.auto&&a.job).length,"#a6e3a1"],
                      ["UNMATCHED ⚠",working.filter(a=>!a.job).length,"#f9e2af"],
                      ["ABSENT / STATUS",absent.length,"#f38ba8"],
                    ].map(([l,v,c])=>(
                      <div key={l} className="statrow"><span style={{color:"#313244"}}>{l}</span><span style={{color:c,fontWeight:"bold"}}>{v}</span></div>
                    ))}
                    <div style={{marginTop:14,display:"flex",gap:8}}>
                      <button className="btn btn-g sm" onClick={()=>{setStep(1);setAssignments([]);setJobQty({});}}>Start Over</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// The Family Map — an old, folded parchment floor plan that unfolds and
// inks itself in when opened. Candles = lights (tap to toggle), footprints =
// motion, names from kitchen face recognition, eyes = cameras, notes = music,
// Rocky = the robot vacuum. Spells = scenes/scripts (tap twice to cast).
// Tap the title three times for a demo walk.

const ROOMS = {
  kitchen:    { name: "Kitchen",        floor: "tile", poly: [[55,40],[219,40],[219,161],[249,191],[219,237],[219,347],[55,347]], label: [130,180], spot: [130,215],
                sensors: ["binary_sensor.kitchen_person","binary_sensor.kitchen_motion_2","binary_sensor.ecobee_kitchen_motion","binary_sensor.kitchen_motion","binary_sensor.kitchen_occupancy"],
                temp: "sensor.ecobee_kitchen_temperature", music: ["media_player.kitchen_speaker","media_player.kitchen_kitchen"] },
  living:     { name: "Living Room",    floor: "woodv", poly: [[249,191],[527,191],[527,435],[219,435],[219,237]], label: [400,420], spot: [400,250],
                sensors: ["binary_sensor.living_room_motion_detector","binary_sensor.ecobee_living_room_motion","binary_sensor.living_room_motion","binary_sensor.living_room_occupancy"],
                temp: "sensor.ecobee_living_room_temperature", music: ["media_player.living_room","media_player.samsung_au8000_65_tv","media_player.living_room_samsung_au8000_65_tv"] },
  foyer:      { name: "Foyer",          floor: "woodv", poly: [[380,435],[487,435],[487,545],[380,545]], label: [433,528], spot: [433,500], sensors: [] },
  back_hall:  { name: "Back Hall",      floor: "woodv", poly: [[487,435],[600,435],[600,521],[537,521],[537,478],[487,478]], label: [548,452], spot: [566,500], sensors: [] },
  pantry:     { name: "Pantry",         floor: "woodv", poly: [[487,478],[537,478],[537,521],[487,521]], label: [512,503], spot: [512,503], sensors: [], small: true, flat: true },
  master_bed: { name: "Master Bedroom", floor: "carpet", poly: [[527,191],[754,191],[754,435],[527,435]], label: [640,395], spot: [610,300],
                sensors: ["binary_sensor.st_motion_sensor_motion","binary_sensor.ecobee_master_bedroom_motion","binary_sensor.master_bedroom_motion","binary_sensor.master_bedroom_occupancy"],
                temp: "sensor.ecobee_master_bedroom_temperature", music: ["media_player.master_bedroom"] },
  closet_w:   { name: "Sam's Closet", lines: ["Sam's", "Closet"],         floor: "carpet", poly: [[527,40],[602,40],[602,96],[578,120],[527,120]], label: [564,80], spot: [558,80], sensors: [], small: true, flat: true, narrow: true },
  closet_e:   { name: "Alex's Closet", lines: ["Alex's", "Closet"],         floor: "carpet", poly: [[684,40],[754,40],[754,120],[704,120],[684,100]], label: [722,80], spot: [726,80], sensors: [], small: true, flat: true, narrow: true },
  master_bath:{ name: "Master Bath",    floor: "tile", poly: [[602,40],[684,40],[684,100],[704,120],[754,120],[754,191],[527,191],[527,120],[578,120],[602,96]], label: [634,150], spot: [643,106],
                sensors: ["binary_sensor.ecobee_master_bathroom_motion","binary_sensor.master_bathroom_motion","binary_sensor.master_bathroom_occupancy"],
                temp: "sensor.ecobee_master_bathroom_temperature" },
  laundry:    { name: "Laundry",        floor: "tile", poly: [[600,435],[754,435],[754,521],[600,521]], label: [660,505], spot: [660,470],
                sensors: ["binary_sensor.laundry_room_keypad_motion","binary_sensor.ecobee_laundry_room_motion","binary_sensor.laundry_room_motion","binary_sensor.laundry_room_occupancy"],
                temp: "sensor.ecobee_laundry_room_temperature" },
  office:     { name: "Office",         floor: "carpet", poly: [[55,347],[219,347],[219,474],[196,497],[196,536],[55,536]], label: [118,500], spot: [125,440],
                sensors: ["binary_sensor.ecobee_office_motion","binary_sensor.office_motion","binary_sensor.office_occupancy"],
                temp: "sensor.ecobee_office_temperature" },
  hallway:    { name: "Hall",           floor: "woodv", poly: [[219,435],[264,435],[264,504],[232,536],[196,536],[196,497],[219,474]], label: [242,455], spot: [242,505],
                sensors: ["binary_sensor.tri_room_hallway_motion_sensor"] },
  guest_bath: { name: "Guest Bath",     floor: "tile", poly: [[264,435],[380,435],[380,550],[264,550]], label: [322,505], spot: [322,480],
                sensors: ["binary_sensor.ecobee_guest_bathroom_motion","binary_sensor.guest_bathroom_motion","binary_sensor.guest_bathroom_occupancy"],
                temp: "sensor.ecobee_guest_bathroom_temperature" },
  riley:     { name: "Riley's Room",  floor: "carpet", poly: [[55,536],[224,536],[224,753],[55,753]], label: [140,665], spot: [120,620],
                sensors: ["binary_sensor.ecobee_playroom_motion","binary_sensor.rileys_room_motion","binary_sensor.rileys_room_occupancy"],
                temp: "sensor.ecobee_playroom_temperature" },
  jordan:     { name: "Jordan's Room",  floor: "carpet", poly: [[224,536],[232,536],[264,504],[264,550],[380,550],[380,753],[224,753]], label: [300,665], spot: [300,620],
                sensors: ["binary_sensor.ecobee_boy_s_room_motion","binary_sensor.jordans_room_motion","binary_sensor.jordans_room_occupancy"],
                temp: "sensor.ecobee_boy_s_room_temperature", music: ["media_player.jordan_s_room_television"] },
  garage:     { name: "Garage",         floor: "stone", poly: [[487,521],[754,521],[754,753],[487,753]], label: [620,545], spot: [620,690],
                sensors: ["binary_sensor.ratgdo_garage_motion","binary_sensor.garage_person"], music: ["media_player.garage"] },
  patio:      { name: "Back Patio",     outdoor: true, poly: [[219,40],[527,40],[527,191],[249,191],[219,161]], label: [370,58], spot: [380,140], sensors: [] },
  porch:      { name: "Porch",          outdoor: true, poly: [[380,545],[487,545],[487,753],[380,753]], label: [433,735], spot: [433,640],
                sensors: ["binary_sensor.front_door_motion"] },
  front_yard: { name: "Front Yard",     outdoor: true, poly: [[40,753],[754,753],[754,830],[40,830]], label: [260,810], spot: [433,790],
                sensors: ["binary_sensor.front_yard_person"] },
  driveway:   { name: "Driveway",       outdoor: true, poly: [[754,500],[875,500],[875,830],[754,830]], label: [814,810], spot: [814,640],
                sensors: ["binary_sensor.driveway_person"] },
};

// Doorways: [roomA, roomB, x, y, swing, width]  swing: 1 = draw a door leaf. width = opening size (default 26)
const DOORS = [
  ["kitchen","patio",234,176,1,34,45], ["kitchen","living",234,214,0,56,123.1,"open"],   // wide-open corner: back-door wall to the breakfast-bar post, tile meets wood on the diagonal ["living","hallway",241,435,0,40],
  ["hallway","office",207.5,485.5,1,26,135], ["hallway","riley",210,536,1,24], ["hallway","jordan",248,520,1,28,-45],
  ["hallway","guest_bath",264,478,1], ["living","foyer",433,435,0,80], ["foyer","porch",433,545,2,34,180],
  ["foyer","back_hall",487,456,0,40], ["back_hall","pantry",512,478,2,26,180], ["back_hall","master_bed",575,435,2,26,180],
  ["master_bed","master_bath",586,191,2,26,180], ["master_bath","closet_w",590,108,2,24,-45], ["master_bath","closet_e",694,110,1,22,45], ["back_hall","laundry",600,478,2],
  ["back_hall","garage",562,521,2,26,180], ["porch","front_yard",433,753,0,60], ["garage","driveway",754,640,0,120],
  ["front_yard","driveway",754,790,0,60],
];

// Candles: [light entity, x, y, kind]  kind: candle | tree
const CANDLES = [
  ["light.kitchen",130,240], ["light.kitchen_sink_left",186,268], ["light.kitchen_sink_right",186,302],
  ["light.upper_cabinet_lights_colorflux_ls3",95,312], ["light.under_cabinet_lights",150,312],
  ["light.living_room_main_dimmer",395,280], ["light.living_room_fireplace_dimmer",478,236],
  ["light.living_room_floor_lamp",492,392], ["light.living_room_pantry_hallway_main_dimmer",556,455],
  ["light.living_room_tribedroom_hallway",242,485], ["light.hallway_tree_lights",212,505,"tree"],
  ["light.foyer_bulb_1",410,478], ["light.foyer_bulb_2",433,470], ["light.foyer_bulb_3",456,478],
  ["light.entrywaylights",433,575],
  ["light.master_bedroom_dimmer",640,300], ["light.alex_lamp",742,357], ["light.sam_lamp",742,252],
  ["light.jordan_bed_lights_2",330,727],
  ["light.playroom",150,600], ["light.playroom_lamp",68,688], ["light.riley_desk_lights",194,736],
  ["light.ratgdo_garage_light",620,610],
  ["light.driveway_lights",770,520], ["light.driveway_floodlight",860,520],
  ["light.front_yard_floodlight",720,768], ["light.garden_lights",163,764],
];

// Cameras: [camera, person/motion sensor, x, y]
const EYES = [
  ["camera.kitchen_camera","binary_sensor.kitchen_person",206,334],
  ["camera.front_door_live_view","binary_sensor.front_door_motion",410,560],
  ["camera.driveway_fluent","binary_sensor.driveway_person",792,530],
  ["camera.front_yard_fluent","binary_sensor.front_yard_person",742,772],
  ["camera.garage_fluent","binary_sensor.garage_person",506,536],
];

// Screens: Apple TVs get a full remote; other players get media controls.
const TVS = [
  { name: "Apple TV · Living Room", remote: "remote.living_room", player: "media_player.living_room", x: 517, y: 313 },
  { name: "Apple TV · Master Bedroom", remote: "remote.master_bedroom", player: "media_player.master_bedroom", x: 538, y: 313 },
  { name: "Apple TV · Garage", remote: "remote.garage", player: "media_player.garage", x: 500, y: 640 },
  { name: "Jordan's Television", player: "media_player.jordan_s_room_television", x: 245, y: 742 },
];

// Furniture, sketched in ink (stroke-only shapes; each one draws itself).
// Placed from Rocky's floor map and a walk-through video of each room.
const FURNITURE = `
<line x1="88" y1="38" x2="178" y2="38"/><line x1="88" y1="43" x2="178" y2="43"/>
<rect x="112" y="58" width="36" height="68" rx="2"/>
<rect x="99" y="66" width="10" height="12"/><rect x="99" y="102" width="10" height="12"/><rect x="124" y="129" width="12" height="9"/><rect x="124" y="47" width="12" height="9"/>
<rect x="151" y="64" width="8" height="56"/>
<rect x="203" y="80" width="14" height="14" rx="3"/><circle cx="210" cy="87" r="4.5"/><rect x="66" y="112" width="12" height="14" rx="2"/>
<path d="M162,124 q22,-6 40,0" opacity=".7"/>
<rect x="183" y="45" width="22" height="12" rx="2"/><path d="M183,57 h22 v8 h-22 z" opacity=".6"/>
<rect x="59" y="45" width="14" height="16" rx="3"/>
<rect x="55" y="170" width="24" height="30"/><line x1="55" y1="185" x2="79" y2="185"/>
<rect x="55" y="202" width="28" height="44"/><line x1="69" y1="202" x2="69" y2="246"/>
<rect x="55" y="248" width="24" height="99"/>
<rect x="79" y="322" width="140" height="25"/>
<rect x="196" y="236" width="23" height="111"/>
<rect x="112" y="324" width="32" height="22"/><circle cx="120" cy="330" r="3.5"/><circle cx="136" cy="330" r="3.5"/><circle cx="120" cy="340" r="3.5"/><circle cx="136" cy="340" r="3.5"/>
<rect x="199" y="270" width="16" height="13" rx="3"/><rect x="199" y="286" width="16" height="13" rx="3"/>
<line x1="219" y1="244" x2="230" y2="244"/>
<circle cx="230" cy="262" r="6"/><circle cx="230" cy="285" r="6"/><circle cx="230" cy="308" r="6"/><circle cx="230" cy="331" r="6"/>
<line x1="300" y1="189" x2="440" y2="189"/><line x1="300" y1="194" x2="440" y2="194"/>
<rect x="272" y="205" width="26" height="140" rx="5"/><rect x="272" y="320" width="92" height="44" rx="5"/>
<line x1="280" y1="210" x2="280" y2="320"/><line x1="298" y1="330" x2="358" y2="330"/>
<path d="M318,225 h130 v120 h-30" opacity=".55"/>
<path d="M491.6,191 L527,226.4"/><path d="M486,196 L522,232 L516,238 L480,202 Z"/><path d="M493,208 q6,-1 10,8"/>
<rect x="511" y="281" width="16" height="64"/><line x1="511" y1="302" x2="527" y2="302"/><line x1="511" y1="324" x2="527" y2="324"/>
<path d="M458,198 l-14,30 h28 z"/><path d="M458,212 l-9,18 h18 z"/>
<rect x="348" y="262" width="34" height="24" rx="2"/><rect x="336" y="269" width="10" height="10"/><rect x="384" y="269" width="10" height="10"/>
<circle cx="492" cy="392" r="8"/>
<path d="M332,395 c14,4 30,4 44,0" stroke-width="2.4" opacity=".6"/>
<rect x="412" y="535" width="42" height="10"/><line x1="404" y1="545" x2="412" y2="545"/><line x1="454" y1="545" x2="462" y2="545"/>
<rect x="383" y="440" width="12" height="30"/>
<line x1="490" y1="484" x2="490" y2="518"/><line x1="534" y1="484" x2="534" y2="518"/><line x1="490" y1="500" x2="500" y2="500"/>
<rect x="652" y="262" width="102" height="78" rx="3"/><rect x="733" y="268" width="17" height="30" rx="5"/><rect x="733" y="304" width="17" height="30" rx="5"/>
<path d="M652,280 h80"/><path d="M656,296 q34,10 74,0"/>
<rect x="730" y="236" width="24" height="22"/><rect x="730" y="345" width="24" height="22"/>
<line x1="751" y1="210" x2="751" y2="236"/><line x1="756" y1="210" x2="756" y2="236"/><line x1="751" y1="366" x2="751" y2="392"/><line x1="756" y1="366" x2="756" y2="392"/>
<rect x="726" y="374" width="28" height="44"/><circle cx="714" cy="394" r="8"/>
<rect x="612" y="191" width="80" height="22"/><line x1="612" y1="202" x2="692" y2="202"/>
<rect x="527" y="281" width="16" height="64"/><line x1="527" y1="302" x2="543" y2="302"/><line x1="527" y1="324" x2="543" y2="324"/><path d="M531,284 v14 M534,285 v13 M537,284 v14 M531,306 v15 M535,307 v14 M531,328 v14 M534,329 v13 M538,328 v14"/>
<rect x="626" y="415" width="34" height="20"/><line x1="643" y1="415" x2="643" y2="435"/>
<path d="M590,380 c10,-8 22,-8 30,0" opacity=".5"/>
<rect x="602" y="42" width="82" height="44" rx="2"/><rect x="612" y="49" width="64" height="30" rx="14"/><circle cx="607" cy="64" r="2.5"/>
<line x1="615" y1="38" x2="671" y2="38"/><line x1="615" y1="43" x2="671" y2="43"/>
<rect x="529" y="140" width="42" height="49"/><line x1="529" y1="140" x2="571" y2="189"/><line x1="571" y1="140" x2="529" y2="189"/>
<rect x="603" y="167" width="105" height="22"/><ellipse cx="629" cy="178" rx="9" ry="6"/><ellipse cx="682" cy="178" rx="9" ry="6"/>
<path d="M714,120 v10 M714,156 v35" stroke-width="3"/><path d="M714,132 h-22 A22,22 0 0,0 714,154" class="sk" stroke-width=".8" opacity=".8"/>
<rect x="725" y="179" width="18" height="10"/><ellipse cx="734" cy="168" rx="7" ry="10"/>
<path d="M531,47 h67 M531,47 v68" stroke-dasharray="2 2"/><path d="M749,47 h-61 M749,47 v68" stroke-dasharray="2 2"/>
<rect x="724" y="447" width="28" height="30"/><circle cx="738" cy="462" r="10"/>
<rect x="724" y="481" width="28" height="30"/><circle cx="738" cy="496" r="10"/>
<line x1="606" y1="441" x2="716" y2="441"/><line x1="606" y1="447" x2="716" y2="447"/>
<rect x="176" y="368" width="40" height="68" rx="2"/><rect x="200" y="380" width="10" height="20"/><rect x="200" y="404" width="10" height="20"/><circle cx="162" cy="402" r="11"/>
<rect x="57" y="390" width="40" height="66"/><line x1="57" y1="412" x2="97" y2="412"/><line x1="57" y1="434" x2="97" y2="434"/>
<line x1="53" y1="400" x2="53" y2="460"/><line x1="58" y1="400" x2="58" y2="460"/>
<line x1="58" y1="516" x2="180" y2="516" stroke-dasharray="6 3"/>
<line x1="58" y1="556" x2="180" y2="556" stroke-dasharray="6 3"/>
<rect x="55" y="700" width="86" height="51" rx="3"/><rect x="58" y="705" width="16" height="41" rx="5"/><path d="M78,700 v51"/>
<rect x="56" y="566" width="24" height="70"/><line x1="56" y1="590" x2="80" y2="590"/><line x1="56" y1="613" x2="80" y2="613"/>
<path d="M110,560 l-12,26 h24 z"/>
<rect x="172" y="684" width="45" height="66"/><circle cx="158" cy="716" r="10"/><line x1="70" y1="751" x2="170" y2="751"/><line x1="70" y1="756" x2="170" y2="756"/>
<circle cx="238" cy="608" r="9"/><rect x="226" y="628" width="32" height="74" rx="5"/><line x1="232" y1="634" x2="232" y2="696"/><rect x="226" y="734" width="38" height="18" rx="1"/><line x1="245" y1="734" x2="245" y2="752"/><rect x="362" y="684" width="16" height="16" rx="1"/>
<rect x="280" y="702" width="98" height="50" rx="3"/><rect x="356" y="707" width="17" height="40" rx="5"/><path d="M350,702 v50"/>
<rect x="350" y="584" width="28" height="58"/><line x1="350" y1="603" x2="378" y2="603"/><line x1="350" y1="622" x2="378" y2="622"/>
<path d="M360,556 l-12,26 h24 z"/>
<line x1="240" y1="751" x2="275" y2="751"/><line x1="240" y1="756" x2="275" y2="756"/>
<rect x="266" y="437" width="76" height="24"/><ellipse cx="304" cy="449" rx="11" ry="7"/>
<rect x="352" y="437" width="20" height="10"/><ellipse cx="362" cy="461" rx="9" ry="12"/>
<rect x="266" y="520" width="50" height="28" stroke-dasharray="3 2"/><line x1="270" y1="526" x2="312" y2="526"/>
<path d="M268,520 v-22 A22,22 0 0,1 290,520" class="sk" stroke-width=".8" opacity=".8"/>
<rect x="320" y="520" width="58" height="28"/><line x1="320" y1="520" x2="378" y2="548"/><line x1="378" y1="520" x2="320" y2="548"/>
<rect x="500" y="560" width="16" height="160"/><line x1="500" y1="600" x2="516" y2="600"/><line x1="500" y1="640" x2="516" y2="640"/><line x1="500" y1="680" x2="516" y2="680"/>
<rect x="560" y="726" width="130" height="24"/><line x1="560" y1="738" x2="690" y2="738"/>
<path d="M700,704 h-110 m10,-7 l-10,7 l10,7" opacity=".45"/>
<line x1="754" y1="582" x2="760" y2="582"/><line x1="754" y1="698" x2="760" y2="698"/>
<line x1="580" y1="751" x2="640" y2="751"/>
<circle cx="380" cy="112" r="20"/><circle cx="350" cy="112" r="7"/><circle cx="410" cy="112" r="7"/><circle cx="380" cy="82" r="7"/><circle cx="380" cy="142" r="7"/>
<line x1="392" y1="600" x2="474" y2="600"/><line x1="392" y1="610" x2="474" y2="610"/><line x1="392" y1="620" x2="474" y2="620"/>
<path d="M110,790 c-12,-4 -10,-22 4,-22 c2,-12 22,-12 24,0 c14,0 16,18 4,22 c-4,10 -28,10 -32,0z"/>
<path d="M330,800 c-10,-3 -8,-18 3,-18 c2,-10 18,-10 20,0 c11,0 13,15 3,18 c-3,8 -23,8 -26,0z"/>
<path d="M790,520 v300"/><path d="M840,520 v300"/>
<!-- kitchen: fruit bowl, mat at the sink, herb pot -->
<circle cx="130" cy="82" r="7"/><circle cx="127" cy="80" r="2"/><circle cx="132" cy="79" r="2"/><circle cx="131" cy="85" r="2"/>
<circle cx="66" cy="230" r="4"/><path d="M66,226 q-4,-7 -8,-6 M66,226 q1,-8 4,-9 M66,226 q5,-5 8,-3"/>
<!-- living: rug medallion + border, pillows, ornaments, plant, remote -->
<path d="M326,233 h114 v104" stroke-dasharray="2 3" opacity=".7"/>
<circle cx="280" cy="214" r="5"/><circle cx="280" cy="336" r="5"/><circle cx="350" cy="356" r="5"/>
<circle cx="454" cy="216" r="1.6"/><circle cx="462" cy="222" r="1.6"/><circle cx="452" cy="224" r="1.6"/><circle cx="458" cy="210" r="1.6"/>
<circle cx="240" cy="416" r="8"/><path d="M240,416 q-9,-10 -14,-6 M240,416 q-2,-14 3,-15 M240,416 q10,-8 13,-3 M240,416 q8,4 12,9"/>
<!-- master bedroom: quilt stitching, bedside rug, laundry hamper -->
<path d="M666,300 v38 M686,300 v38 M706,300 v38 M656,318 h76"/>
<circle cx="560" cy="410" r="9"/><path d="M553,405 l14,10 M553,415 l14,-10"/>
<!-- master bath: mat by the vanity, towel ring by the tub -->
<rect x="575" y="150" width="12" height="30" rx="3"/><path d="M575,154 h12 M575,176 h12"/>
<rect x="622" y="92" width="40" height="13" rx="3"/>
<!-- guest bath: mat by the shower, towel -->
<rect x="334" y="500" width="30" height="13" rx="3"/><path d="M290,438 v14 h6 v-14"/>
<!-- office: books on the storage shelves, rug under the chair -->
<path d="M61,392 v18 M65,392 v18 M69,394 v16 M74,392 v18 M80,395 v15 M61,414 v18 M66,414 v18 M71,416 v16 M77,414 v18 M61,436 v18 M67,436 v18"/>
<ellipse cx="160" cy="404" rx="22" ry="15" stroke-dasharray="3 3"/>
<!-- Riley: beanbag, rug, game controller -->
<circle cx="120" cy="590" r="13"/><path d="M110,586 q10,-8 20,0"/>
<ellipse cx="140" cy="650" rx="36" ry="20" stroke-dasharray="4 3"/>
<path d="M190,660 h12 q4,0 4,4 q0,4 -4,4 h-12 q-4,0 -4,-4 q0,-4 4,-4 z"/>
<!-- Jordan: toy bin, scattered bricks, rug -->

<rect x="276" y="632" width="6" height="4"/><rect x="290" y="640" width="6" height="4"/><rect x="282" y="650" width="4" height="6"/>
<ellipse cx="320" cy="668" rx="34" ry="18" stroke-dasharray="4 3"/>
<!-- laundry: hamper -->
<rect x="682" y="488" width="22" height="18" rx="5"/><path d="M684,493 h18 M684,499 h18"/>
<!-- garage: hanging tools over the bench, trash cans, oil drip -->
<path d="M574,724 v-10 M570,714 h8 M594,724 v-12 M590,716 l8,-6 M614,724 v-10 l-4,-4 M634,724 v-12 M630,712 h8 M654,724 v-9"/>
<path d="M585,700 c4,-5 12,-3 13,2 c1,6 -8,9 -12,5 c-3,-2 -3,-5 -1,-7 z" opacity=".6"/>
<!-- patio: grill and planters -->
<circle cx="484" cy="65" r="8"/><circle cx="484" cy="65" r="2.2"/><rect x="466" y="59" width="9.5" height="12" rx="1"/><rect x="492.5" y="59" width="9.5" height="12" rx="1"/>
<circle cx="236" cy="56" r="7"/><path d="M236,56 q-5,-8 -8,-6 M236,56 q2,-9 6,-8"/><circle cx="510" cy="176" r="7"/>
<!-- front: shrubs along the house, grass tufts, stepping stones, mailbox -->
<path d="M70,770 c-6,-1 -6,-10 1,-10 c1,-6 11,-6 12,0 c7,0 7,9 1,10 c-2,5 -12,5 -14,0z"/>
<path d="M200,770 c-6,-1 -6,-10 1,-10 c1,-6 11,-6 12,0 c7,0 7,9 1,10 c-2,5 -12,5 -14,0z"/>
<path d="M260,770 c-6,-1 -6,-10 1,-10 c1,-6 11,-6 12,0 c7,0 7,9 1,10 c-2,5 -12,5 -14,0z"/>
<path d="M520,770 c-6,-1 -6,-10 1,-10 c1,-6 11,-6 12,0 c7,0 7,9 1,10 c-2,5 -12,5 -14,0z"/>
<path d="M660,770 c-6,-1 -6,-10 1,-10 c1,-6 11,-6 12,0 c7,0 7,9 1,10 c-2,5 -12,5 -14,0z"/>
<path d="M60,818 l2,-6 l2,6 l2,-5 M170,822 l2,-6 l2,6 l2,-5 M300,816 l2,-6 l2,6 l2,-5 M560,820 l2,-6 l2,6 l2,-5 M640,812 l2,-6 l2,6 l2,-5 M720,824 l2,-6 l2,6 l2,-5 M420,826 l2,-6 l2,6 l2,-5"/>
<ellipse cx="500" cy="800" rx="9" ry="6"/><ellipse cx="530" cy="808" rx="9" ry="6"/><ellipse cx="560" cy="800" rx="9" ry="6"/>
<rect x="868" y="806" width="12" height="8" rx="3"/><path d="M874,814 v14"/>
<!-- driveway cracks -->
<path d="M806,560 l5,9 l-3,8 l6,10"/><path d="M826,690 l-5,8 l4,7 l-3,9"/>
<!-- handwritten notes -->
<text class="inknote" x="318" y="376">the good couch</text>
<text class="inknote" x="300" y="626">mind the bricks</text>
<text class="inknote" x="130" y="152">supper here</text>
<text class="inknote" x="172" y="110">Rocky's bed</text>
<text class="inknote" x="814" y="584">mind the crack</text>
`;

const SPELLS = [
  { name: "Arrive Home", entity: "scene.arrive_home_lights", note: "light the way in" },
  { name: "Evening Lights", entity: "scene.evening_lights", note: "candles for the evening" },
  { name: "Late Night TV", entity: "scene.late_night_tv", note: "dim for the telly" },
  { name: "School Morning", entity: "scene.school_morning", note: "rise and shine" },
  { name: "No School Morning", entity: "scene.no_school_morning", note: "a gentler waking" },
  { name: "Guest Goodnight", entity: "script.guest_goodnight", note: "send the guests to bed" },
  { name: "Silence the Telly", entity: "script.living_room_tv_all_off", note: "living room TV off" },
];

// Contact sensors on doors, keyed "roomA>roomB" as in DOORS: the leaf on the map swings to match.
const DOOR_SENSORS = {
  "foyer>porch": "binary_sensor.front_door", "kitchen>patio": "binary_sensor.back_door", "back_hall>garage": "binary_sensor.garage_door",
  "back_hall>pantry": "binary_sensor.pantry_door_contact", "back_hall>laundry": "binary_sensor.laundry_door_contact_sensor_contact",
  "back_hall>master_bed": "binary_sensor.master_bedroom_door_contact", "master_bed>master_bath": "binary_sensor.master_bathroom_door_contact",
  "hallway>office": "binary_sensor.office_door_contact_sensor_contact", "hallway>jordan": "binary_sensor.boy_s_room_door_contact",
  "hallway>riley": "binary_sensor.playroom_door_contact",
};
// Window contact sensors: [entity, x1, y1, x2, y2, outward nx, ny] along the outside wall.
// "Left/right" are as seen from inside the room, facing the window.
const WINDOWS = [
  ["binary_sensor.left_kitchen_window", 88, 40.5, 133, 40.5, 0, -1], ["binary_sensor.right_kitchen_window", 133, 40.5, 178, 40.5, 0, -1],
  ["binary_sensor.left_lr_window", 300, 191.5, 370, 191.5, 0, -1], ["binary_sensor.right_lr_window", 370, 191.5, 440, 191.5, 0, -1],
  ["binary_sensor.office_window", 55.5, 400, 55.5, 460, -1, 0], ["binary_sensor.boys_window", 240, 753.5, 275, 753.5, 0, 1],
  ["binary_sensor.sams_window", 753.5, 214, 753.5, 232, 1, 0], ["binary_sensor.alexs_window", 753.5, 370, 753.5, 388, 1, 0],
];
const EXTRAS = {
  frontLock: "lock.front_door_lock", garageDoor: "cover.ratgdo_garage_door", backDoor: "binary_sensor.back_door",
  faces: "input_text.kitchen_recent_faces", rocky: "vacuum.rocky", rockyRoom: "sensor.rocky_current_room", rockyDock: [194, 63],
  heat: ["climate.ecobee", "climate.my_ecobee_ecobee"], hearth: [497.7, 217],
  // the cars, as brooms in the garage: each rests there while its "home" helper is on (e.g. kept by a camera/Frigate
  // automation that sees the car parked) and is "out flying" when not.
  brooms: [{ name: "First Car", sensor: "input_boolean.car2_home", x: 640, y: 644, tilt: -4 },
           { name: "Second Car", sensor: "input_boolean.car_home", x: 638, y: 682, tilt: 3 }],
  people: [["person.alex","Alex"],["person.sam","Sam"],["person.riley","Riley"]],
  sun: "sun.sun", weather: ["weather.home", "weather.forecast_home"], lowBattery: 15,
};
// What the parchment says about the sky, by weather state.
const SKY_WORDS = { "sunny": "fair skies", "clear-night": "a clear night", "partlycloudy": "patchy cloud", "cloudy": "grey skies",
  "rainy": "rain falling", "pouring": "pouring rain", "lightning": "thunder about", "lightning-rainy": "a thunderstorm",
  "snowy": "snow falling", "snowy-rainy": "sleet", "hail": "hail", "fog": "fog", "windy": "a stiff wind", "windy-variant": "wind and cloud",
  "exceptional": "strange weather" };
const SKY_FX = { "rainy": "rain", "pouring": "rain heavy", "lightning": "storm", "lightning-rainy": "rain heavy storm",
  "snowy": "snow", "snowy-rainy": "snow rain", "hail": "snow rain heavy", "fog": "fog", "cloudy": "overcast", "windy-variant": "overcast" };
// Tiles for the falling weather (seamless; the layer slides one tile and repeats).
const RAIN_TILE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg stroke='%233b2412' stroke-width='1.3' stroke-linecap='round' opacity='.9'%3E%3Cpath d='M8,4 l-3,11'/%3E%3Cpath d='M38,18 l-3,11'/%3E%3Cpath d='M22,38 l-3,11'/%3E%3Cpath d='M52,46 l-3,11'/%3E%3C/g%3E%3C/svg%3E\")";
const SNOW_TILE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cg fill='%23fffaf0' stroke='%233b2412' stroke-width='.5' opacity='.9'%3E%3Ccircle cx='10' cy='12' r='2.2'/%3E%3Ccircle cx='48' cy='6' r='1.6'/%3E%3Ccircle cx='66' cy='38' r='2.4'/%3E%3Ccircle cx='26' cy='50' r='1.8'/%3E%3Ccircle cx='54' cy='70' r='1.5'/%3E%3Ccircle cx='8' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E\")";

// Wood floor: long staggered planks with oak grain, all running top-to-bottom.
// One pattern in user space, so the boards run on unbroken from room to room.
function woodPattern() {
  let seed = 20261208;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const W = 11, COLS = 12, H = 330, out = [];
  let joints = [];
  for (let c = 0; c < COLS; c++) {
    const x = c * W;
    out.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#5a3818" stroke-width=".55" opacity=".5"/>`);
    const prev = joints; joints = [];
    let y = -rnd() * 200;
    while (y < H) {
      let len = 110 + rnd() * 150;
      // stagger: keep each joint well clear of the joints in the board beside it
      for (let tries = 0; tries < 6 && prev.some(j => Math.abs(((y + len - j) % H + H * 1.5) % H - H / 2) < 38); tries++) len += 40;
      const y0 = y, y1 = Math.min(y + len, H + 300);
      const a = Math.max(0, y0), b = Math.min(H, y1);
      if (b > a) {
        // aged boards: uneven darkening, the odd board much darker where finish wore through and oxidised
        const tone = (rnd() < .25 ? .13 + rnd() * .1 : .02 + rnd() * .08).toFixed(3);
        out.push(`<rect x="${x}" y="${a.toFixed(1)}" width="${W}" height="${(b - a).toFixed(1)}" fill="#7a4a1e" opacity="${tone}"/>`);
        // flowing grain lines
        const n = 1 + Math.floor(rnd() * 2);
        for (let k = 0; k < n; k++) {
          const gx = x + 2.5 + rnd() * 6, w1 = (rnd() - .5) * 3, w2 = (rnd() - .5) * 3;
          out.push(`<path d="M${gx.toFixed(1)},${(a + 2).toFixed(1)} C${(gx + w1).toFixed(1)},${(a + (b - a) / 3).toFixed(1)} ${(gx + w2).toFixed(1)},${(a + 2 * (b - a) / 3).toFixed(1)} ${gx.toFixed(1)},${(b - 2).toFixed(1)}" fill="none" stroke="#5a3818" stroke-width=".3" opacity=".3"/>`);
        }
        // patina: worn pale patches along the traffic, dark wax build-up at board edges
        if (rnd() < .3) { const py = a + rnd() * (b - a); out.push(`<ellipse cx="${(x + W / 2).toFixed(1)}" cy="${py.toFixed(1)}" rx="${(3 + rnd() * 3).toFixed(1)}" ry="${(8 + rnd() * 16).toFixed(1)}" fill="#f6e7c4" opacity=".4"/>`); }
        out.push(`<line x1="${x + .8}" y1="${a.toFixed(1)}" x2="${x + .8}" y2="${b.toFixed(1)}" stroke="#4a2c10" stroke-width="1.2" opacity=".12"/>`);
        // knots
        if (rnd() < .2 && b - a > 20) { const kx = x + 3 + rnd() * 5, ky = a + 6 + rnd() * (b - a - 12);
          out.push(`<ellipse cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" rx="1.1" ry="1.9" fill="#4a2c10" opacity=".35"/><ellipse cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" rx="2" ry="3.4" fill="none" stroke="#5a3818" stroke-width=".3" opacity=".3"/>`); }
        // scuffs and scratches
        for (let s = 0, ns = Math.floor(rnd() * 3); s < ns; s++) { const sx = x + 1 + rnd() * (W - 2), sy = a + rnd() * (b - a), dx = (rnd() - .5) * 5, dy = (rnd() - .5) * 7;
          out.push(`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + dx).toFixed(1)}" y2="${(sy + dy).toFixed(1)}" stroke="#4a2c10" stroke-width=".25" opacity=".3"/>`); }
        // a hairline split running along the grain
        if (rnd() < .12 && b - a > 30) { const cx2 = x + 2 + rnd() * 7, cy = a + rnd() * (b - a - 20);
          out.push(`<path d="M${cx2.toFixed(1)},${cy.toFixed(1)} l.4,6 l-.3,5 l.2,6" fill="none" stroke="#3b2412" stroke-width=".35" opacity=".45"/>`); }
        // the occasional cathedral arch, like oak
        if (rnd() < .55 && b - a > 30) {
          const m = a + 10 + rnd() * (b - a - 20), cx = x + W / 2;
          for (let r = 0; r < 3; r++) out.push(`<path d="M${x + 1.2},${(m + 6 + r * 4).toFixed(1)} Q${cx.toFixed(1)},${(m - 8 + r * 4).toFixed(1)} ${x + W - 1.2},${(m + 6 + r * 4).toFixed(1)}" fill="none" stroke="#5a3818" stroke-width=".3" opacity=".28"/>`);
        }
      }
      // butt joint where this board ends
      if (y1 > 0 && y1 < H) {
        joints.push(y1);
        out.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x + W}" y2="${y1.toFixed(1)}" stroke="#5a3818" stroke-width=".55" opacity=".55"/>`);
      }
      y = y1;
    }
  }
  return `<pattern id="woodv" width="${W * COLS}" height="${H}" patternUnits="userSpaceOnUse">${out.join("")}</pattern>`;
}
const WALL_LATIN = ["domus nostra", "pax huic domui", "hic habitamus", "lux in tenebris", "per aspera ad astra",
  "cave canem", "carpe diem", "omnia vincit amor", "fiat lux", "festina lente", "nunc est bibendum", "dum spiro spero",
  "ubi amor ibi domus", "semper fidelis", "alis volat propriis"];
const WOODV = woodPattern();

const STEP = 17, STEP_MS = 280, LINGER_MS = 15 * 60e3, OUTDOOR_LINGER_MS = 3 * 60e3, CARRY_MS = 4 * 60e3, MAX_HOPS = 4;
const STORE = "family-map-walkers-v1", FOLD = "family-map-folded";
const HOLD = matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 1100; // the cover rests a moment before opening
const D0 = HOLD + 1250; // ink starts after the paper unfolds

const graph = {};
for (const [a, b, x, y] of DOORS) {
  (graph[a] ||= []).push({ to: b, door: [x, y] });
  (graph[b] ||= []).push({ to: a, door: [x, y] });
}
function route(from, to) {
  if (from === to) return { hops: 0, pts: [ROOMS[to].spot] };
  const prev = { [from]: null }, q = [from];
  while (q.length) {
    const r = q.shift();
    if (r === to) break;
    for (const e of graph[r] || []) if (!(e.to in prev)) { prev[e.to] = { r, door: e.door }; q.push(e.to); }
  }
  if (!(to in prev)) return null;
  const pts = [ROOMS[to].spot]; let cur = to, hops = 0;
  while (prev[cur]) { pts.unshift(prev[cur].door); cur = prev[cur].r; hops++; }
  pts.unshift(ROOMS[from].spot);
  return { hops, pts };
}
function stepsAlong(pts) {
  const out = []; let side = 1, carry = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy); if (!len) continue;
    const ux = dx / len, uy = dy / len, ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    for (let d = carry; d < len; d += STEP) {
      out.push({ x: x1 + ux * d - uy * 4.5 * side, y: y1 + uy * d + ux * 4.5 * side, ang, side, cx: x1 + ux * d, cy: y1 + uy * d });
      side = -side;
    }
    carry = (carry + Math.ceil((len - carry) / STEP) * STEP) - len;
  }
  return out;
}
const SVGNS = "http://www.w3.org/2000/svg";
// ---- hand-drawn wobble, baked into the shapes once ----
// (A live SVG noise filter looked the same but had to be recomputed across the
// whole map on every animation frame, which made the drawing stutter.)
const wn = (x, y) => Math.sin(x * .131 + y * .067) * .6 + Math.sin(x * .053 - y * .109 + 1.7) * .4;
function wobble(pts, closed, amp = .9) {
  const P = closed ? [...pts, pts[0]] : pts, out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[i + 1], L = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / L, ny = (x2 - x1) / L, n = Math.max(1, Math.round(L / 7));
    for (let k = 0; k < n; k++) {
      const t = k / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, o = amp * wn(x, y);
      out.push([x + nx * o, y + ny * o]);
    }
  }
  if (!closed) { const [x, y] = P[P.length - 1]; out.push([x, y]); }
  return "M" + out.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + (closed ? "Z" : "");
}
function outline(n) {
  const g = (a) => parseFloat(n.getAttribute(a)) || 0, tag = n.tagName;
  if (tag === "line") return [[[g("x1"), g("y1")], [g("x2"), g("y2")]], false];
  if (tag === "polygon") return [n.getAttribute("points").trim().split(/\s+/).map(p => p.split(",").map(Number)), true];
  if (tag === "circle" || tag === "ellipse") {
    const cx = g("cx"), cy = g("cy"), rx = tag === "circle" ? g("r") : g("rx"), ry = tag === "circle" ? g("r") : g("ry"), N = Math.max(12, Math.round((rx + ry) * 1.2)), pts = [];
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return [pts, true];
  }
  if (tag === "rect") {
    const x = g("x"), y = g("y"), w = g("width"), h = g("height"), r = Math.min(g("rx"), w / 2, h / 2), pts = [];
    if (!r) return [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true];
    const arc = (cx, cy, a0) => { for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * Math.PI / 2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); arc(x + r, y + r, Math.PI);
    return [pts, true];
  }
  return null;
}
// Swap rect/circle/ellipse/line/polygon children for wobbly paths, keeping their other attributes.
function roughen(group, amp) {
  for (const n of [...group.querySelectorAll("rect,circle,ellipse,line,polygon")]) {
    const o = outline(n); if (!o) continue;
    const p = document.createElementNS(SVGNS, "path");
    for (const a of n.attributes) if (!["x","y","width","height","rx","ry","r","cx","cy","x1","y1","x2","y2","points"].includes(a.name)) p.setAttribute(a.name, a.value);
    p.setAttribute("d", wobble(o[0], o[1], amp));
    for (const k of ["_len", "dataset"]) if (k === "_len" && n._len) p._len = n._len;
    n.replaceWith(p);
  }
}

const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
const perimeter = (poly) => poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
const FOOT = "M0,-7 C2.8,-7 3.2,-3 2.6,0 C2.2,2 -2.2,2 -2.6,0 C-3.2,-3 -2.8,-7 0,-7 Z M0,3.2 C2,3.2 2.2,6.8 0,6.8 C-2.2,6.8 -2,3.2 0,3.2 Z";
const STAR = "M0,-8 L2.4,-2.5 L8,-2.5 L3.5,1.2 L5.2,7 L0,3.6 L-5.2,7 L-3.5,1.2 L-8,-2.5 L-2.4,-2.5 Z";
const ICONS = {
  burns: `<svg viewBox="-10 -16 20 28"><ellipse cx="0" cy="9" rx="7" ry="2.5" fill="none" stroke="#3b2412"/><rect x="-3" y="-3" width="6" height="12" fill="#f6ecd2" stroke="#3b2412"/><path d="M0,-12 C3,-8 2.5,-5 0,-4 C-2.5,-5 -3,-8 0,-12Z" fill="#f2b233" stroke="#a5600f" stroke-width=".6"/></svg>`,
  sleeps: `<svg viewBox="-10 -16 20 28"><ellipse cx="0" cy="9" rx="7" ry="2.5" fill="none" stroke="#3b2412"/><rect x="-3" y="-3" width="6" height="12" fill="#f6ecd2" stroke="#3b2412"/><line x1="0" y1="-3" x2="0" y2="-6" stroke="#3b2412"/></svg>`,
  reach: `<svg viewBox="-10 -16 20 28"><g opacity=".45"><ellipse cx="0" cy="9" rx="7" ry="2.5" fill="none" stroke="#3b2412" stroke-dasharray="2 2"/><rect x="-3" y="-3" width="6" height="12" fill="none" stroke="#3b2412" stroke-dasharray="2 2"/></g></svg>`,
  about: `<svg viewBox="-12 -12 24 24"><path d="${FOOT}" transform="translate(-4,2) rotate(-10)" fill="#2a170a"/><path d="${FOOT}" transform="translate(5,-4) rotate(10) scale(-1,1)" fill="#2a170a"/></svg>`,
  watches: `<svg viewBox="-14 -9 28 18"><path d="M-12,0 Q0,-10 12,0 Q0,10 -12,0Z" fill="#f6ecd2" stroke="#3b2412"/><circle r="4" fill="#3b2412"/></svg>`,
  music: `<svg viewBox="-10 -12 20 22"><path d="M-3,6 V-8 L7,-10 V4" fill="none" stroke="#3b2412" stroke-width="1.6"/><ellipse cx="-5" cy="6" rx="3.2" ry="2.4" fill="#3b2412"/><ellipse cx="5" cy="4" rx="3.2" ry="2.4" fill="#3b2412"/></svg>`,
  tv: `<svg viewBox="-12 -10 24 20"><rect x="-9" y="-7" width="18" height="12" rx="1.5" fill="#9fc3d8" stroke="#3b2412"/><line x1="-4" y1="7.5" x2="4" y2="7.5" stroke="#3b2412" stroke-width="1.2"/></svg>`,
  rocky: `<svg viewBox="-12 -12 24 24"><circle r="9" fill="#f6ecd2" stroke="#3b2412" stroke-width="1.4"/><path d="M-6,-5 A8,8 0 0 1 6,-5" fill="none" stroke="#3b2412" stroke-width="2"/><circle r="2.2" fill="#3b2412"/></svg>`,
};

// Aged paper: fold creases (3 panels x 2 rows), foxing stains, scorched edges.
const PAPER_CSS = `
  .paper { position:absolute; inset:0; pointer-events:none; z-index:5; mix-blend-mode:multiply;
    background:
      linear-gradient(90deg, transparent calc(33.3% - 10px), rgba(90,60,25,.10) calc(33.3% - 2px), rgba(70,45,15,.35) 33.3%, rgba(255,250,235,.0) calc(33.3% + 1px), rgba(90,60,25,.06) calc(33.3% + 12px), transparent calc(33.3% + 26px)),
      linear-gradient(90deg, transparent calc(66.6% - 22px), rgba(90,60,25,.07) calc(66.6% - 8px), rgba(70,45,15,.32) 66.6%, rgba(90,60,25,.10) calc(66.6% + 2px), transparent calc(66.6% + 12px)),
      linear-gradient(180deg, transparent calc(50% - 14px), rgba(90,60,25,.08) calc(50% - 3px), rgba(70,45,15,.30) 50%, rgba(90,60,25,.07) calc(50% + 4px), transparent calc(50% + 18px)),
      linear-gradient(90deg, rgba(80,50,20,.10), transparent 8%, transparent 26%, rgba(80,50,20,.07) 33.3%, transparent 40%, transparent 60%, rgba(80,50,20,.08) 66.6%, transparent 74%, transparent 92%, rgba(80,50,20,.12)),
      radial-gradient(ellipse 9% 7% at 14% 22%, rgba(150,95,35,.22), rgba(150,95,35,.08) 60%, transparent 70%),
      radial-gradient(ellipse 5% 4% at 82% 14%, rgba(140,85,30,.25), transparent 70%),
      radial-gradient(ellipse 12% 8% at 71% 78%, rgba(150,100,40,.16), rgba(150,100,40,.05) 65%, transparent 72%),
      radial-gradient(ellipse 3% 2.4% at 44% 62%, rgba(120,70,25,.28), transparent 70%),
      radial-gradient(ellipse 7% 10% at 92% 55%, rgba(150,95,35,.14), transparent 70%),
      radial-gradient(ellipse 4% 3% at 30% 88%, rgba(130,80,30,.22), transparent 70%),
      radial-gradient(ellipse 2% 1.6% at 57% 9%, rgba(100,60,20,.35), transparent 70%);
    box-shadow: inset 0 0 120px rgba(110,65,20,.55), inset 0 0 22px rgba(70,40,10,.55), inset 0 0 4px rgba(50,25,5,.8); }
  .wrap.hasPaper .mottle { display:none; }
  .wrap.hasPaper .paper { background: var(--mm-paper) center / 100% 100% no-repeat;
    box-shadow: inset 0 0 70px rgba(110,65,20,.35), inset 0 0 14px rgba(70,40,10,.45), inset 0 0 3px rgba(50,25,5,.7); }
  .mottle { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:4; mix-blend-mode:multiply; opacity:.9; }
  .motes { position:absolute; inset:0; pointer-events:none; z-index:6; overflow:hidden; }
  .motes i { position:absolute; width:4px; height:4px; border-radius:50%; background:#ffd98a; box-shadow:0 0 8px 2px rgba(255,200,90,.8); opacity:0; }
`;

class MaraudersMapCard extends HTMLElement {
  setConfig(config) { this._config = config || {}; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: "full", rows: 12 }; }

  connectedCallback() {
    if (!this._built) this._build();
    // diagnostics: open the dashboard with ?mmperf and the card reports frame timings as an "mm_perf" event
    if (location.search.includes("mmperf") && !this._perf) {
      const P = this._perf = { hass: 0, renders: 0, d: [] }, t0 = performance.now(); let last = t0;
      const f = (now) => { P.d.push([now - t0, now - last]); last = now; if (now - t0 < 16000) requestAnimationFrame(f); else rep(); };
      requestAnimationFrame(f);
      const st = (a, b) => { const x = P.d.filter(([t]) => t >= a && t < b).map(([, g]) => g); const avg = x.reduce((p, q) => p + q, 0) / (x.length || 1);
        const y = [...x].sort((p, q) => p - q); return { fps: Math.round(1000 / avg), p95: Math.round(y[Math.floor(y.length * .95)] || 0), max: Math.round(y[y.length - 1] || 0) }; };
      const rep = () => this._hass?.connection?.sendMessagePromise({ type: "fire_event", event_type: "mm_perf", event_data: {
        intro: st(0, 6000), idle: st(8000, 16000), hass_updates: P.hass, renders: P.renders, rate: this._anims?.[0]?.playbackRate, long: P.d.filter(([, g]) => g > 150).map(([t, g]) => `${Math.round(t)}:${Math.round(g)}`).join(" "), sk: this._gFurn?.querySelectorAll(".sk").length,
        w: Math.round(this.getBoundingClientRect().width), h: Math.round(this.getBoundingClientRect().height), dpr: devicePixelRatio, ua: navigator.userAgent.slice(-40) } }).catch(() => {});
    }
    clearInterval(this._tick);
    let n = 0;
    this._tick = setInterval(() => { this._expire(); if (++n % 3 === 0) this._render(); }, 20e3); // keeps "for 12 min" fresh
    clearInterval(this._amb);
    this._amb = setInterval(() => { if (!document.hidden) this._sparkle(2); }, 3500);
    requestAnimationFrame(() => { this._fitLabels(); this._config?.swear === false ? this._draw() : this._awaitSwear(); });
    document.fonts?.ready.then(() => this._fitLabels());
    setTimeout(() => this._fitLabels(), 2500);
  }
  disconnectedCallback() { clearInterval(this._tick); clearInterval(this._amb); clearInterval(this._camT); cancelAnimationFrame(this._uf); }

  set hass(hass) {
    this._hass = hass;
    if (this._perf) this._perf.hass++;
    if (!this._built) this._build();
    const now = Date.now();
    const first = !this._prev;
    this._prev ||= {};
    for (const [rid, room] of Object.entries(ROOMS)) {
      for (const eid of room.sensors) {
        const s = hass.states[eid]; if (!s) continue;
        const was = this._prev[eid];
        if (!first && was !== "on" && s.state === "on") this._activity(rid, now);
        if (first && s.state === "on" && now - Date.parse(s.last_changed) < 5 * 60e3 && !this._walkers.some(w => w.room === rid))
          this._spawn(rid, Date.parse(s.last_changed), null, true);
        this._prev[eid] = s.state;
      }
    }
    this._faces(hass, now);
    // HA hands over a new hass on every state change anywhere in the house; skip the redraw
    // unless one of the entities drawn on the map changed (state objects are replaced when they change).
    const ids = this._watchIds();
    const sig = ids.map(e => hass.states[e]);
    const ws = this._walkers.map(w => w.id + w.room + (w.name || "") + w.moving).join("|");
    if (!this._popRefresh && this._sig && ws === this._ws && sig.length === this._sig.length && sig.every((v, i) => v === this._sig[i])) return;
    this._sig = sig; this._ws = ws;
    this._render();
  }
  _watchIds() {
    if (this._watch && this._watchFor === this._hass?.states[EXTRAS.people[0]?.[0]]) return this._watch;
    const ids = new Set([EXTRAS.frontLock, EXTRAS.garageDoor, EXTRAS.backDoor, EXTRAS.rocky, EXTRAS.rockyRoom, EXTRAS.sun, ...EXTRAS.weather, ...EXTRAS.heat, ...EXTRAS.brooms.map(b => b.sensor).filter(Boolean)]);
    (this._candles || []).forEach(c => ids.add(c.eid));
    Object.values(DOOR_SENSORS).forEach(e => ids.add(e));
    WINDOWS.forEach(w => ids.add(w[0]));
    (this._eyes || []).forEach(e => { ids.add(e.sensor); ids.add(e.cam); });
    (this._tvs || []).forEach(t => ids.add(t.tv.player));
    for (const r of Object.values(ROOMS)) { if (r.temp) ids.add(r.temp); (r.music || []).forEach(m => ids.add(m)); }
    for (const [p] of EXTRAS.people) { ids.add(p); const src = this._hass?.states[p]?.attributes?.source; if (src) ids.add(src); }
    this._watchFor = this._hass?.states[EXTRAS.people[0]?.[0]];
    return (this._watch = [...ids].filter(Boolean));
  }

  // ---------- presence model ----------
  _activity(rid, t) {
    const here = this._walkers.find(w => w.room === rid && !w.moving);
    if (here) { here.seen = t; return; }
    let best = null;
    for (const w of this._walkers) {
      if (w.moving || t - w.seen > CARRY_MS) continue;
      const r = route(w.room, rid); if (!r || r.hops > MAX_HOPS) continue;
      const score = r.hops * 60e3 + (t - w.seen) + (this._roomFresh(w.room, t) ? 45e3 : 0);
      if (!best || score < best.score) best = { w, r, score };
    }
    if (best) this._walk(best.w, best.r.pts, t);
    else this._spawn(rid, t, null, false);
  }
  _roomFresh(rid, t) {
    return ROOMS[rid].sensors.some(e => {
      const s = this._hass?.states[e];
      return s && s.state === "on" && t - Date.parse(s.last_changed) < 8e3 && !/ecobee|occupancy/.test(e);
    });
  }
  _spawn(rid, t, name, quiet) {
    const w = { id: Math.random().toString(36).slice(2), room: rid, seen: t, name, moving: false, x: ROOMS[rid].spot[0], y: ROOMS[rid].spot[1] };
    this._walkers.push(w);
    if (!quiet) this._prints(stepsAlong([[w.x - 30, w.y + 12], [w.x, w.y]]));
    this._save();
    return w;
  }
  _walk(w, pts, t) {
    w.moving = true; w.seen = t;
    const steps = stepsAlong(pts);
    this._prints(steps, (i, s) => { w.x = s.cx; w.y = s.cy; this._placeTag(w); });
    setTimeout(() => {
      w.moving = false; w.room = this._roomAt(pts[pts.length - 1]); w.seen = Date.now();
      [w.x, w.y] = pts[pts.length - 1]; this._save(); this._render();
    }, steps.length * STEP_MS + 50);
  }
  _roomAt(p) {
    for (const [rid, r] of Object.entries(ROOMS)) if (r.spot[0] === p[0] && r.spot[1] === p[1]) return rid;
    return "living";
  }
  _faces(hass, now) {
    const s = hass.states[EXTRAS.faces]; if (!s) return;
    let data; try { data = JSON.parse(s.state); } catch { return; }
    for (const [name, ts] of Object.entries(data || {})) {
      const ms = ts * 1000;
      if ((this._faceSeen[name] || 0) >= ms) continue;
      this._faceSeen[name] = ms;
      if (now - ms > 3 * 60e3) continue;
      for (const w of this._walkers) if (w.name === name) w.name = null;
      let w = this._walkers.find(w => w.room === "kitchen" && !w.name) || this._walkers.find(w => w.room === "kitchen");
      if (!w) w = this._spawn("kitchen", ms, null, false);
      w.name = name; w.seen = Math.max(w.seen, ms);
      this._save();
    }
  }
  _expire() {
    const now = Date.now(), before = this._walkers.length;
    this._walkers = this._walkers.filter(w => {
      if (w.moving) return true;
      const out = ROOMS[w.room].outdoor;
      const anyOn = ROOMS[w.room].sensors.some(e => this._hass?.states[e]?.state === "on");
      return now - w.seen < (out ? OUTDOOR_LINGER_MS : LINGER_MS) || (anyOn && !out && now - w.seen < 60 * 60e3);
    });
    if (this._walkers.length !== before) { this._save(); this._render(); }
  }
  _save() {
    try { localStorage.setItem(STORE, JSON.stringify({ w: this._walkers.map(({ id, room, seen, name }) => ({ id, room, seen, name })), f: this._faceSeen })); } catch {}
  }
  _load() {
    this._walkers = []; this._faceSeen = {};
    try {
      const d = JSON.parse(localStorage.getItem(STORE) || "{}");
      this._faceSeen = d.f || {};
      for (const w of d.w || []) if (ROOMS[w.room] && Date.now() - w.seen < LINGER_MS)
        this._walkers.push({ ...w, moving: false, x: ROOMS[w.room].spot[0], y: ROOMS[w.room].spot[1] });
    } catch {}
  }

  // ---------- building the page ----------
  _build() {
    this._built = true;
    this._load();
    const root = this.attachShadow({ mode: "open" });
    let folded = false; try { folded = localStorage.getItem(FOLD) === "1"; } catch {}
    root.innerHTML = `
<style>
  @import url('https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Grenze+Gotisch:wght@500&family=La+Belle+Aurore&display=swap');
  :host { display:block; container-type:inline-size; }
  * { box-sizing:border-box; }
  .wrap { position:relative; border-radius:4px; overflow:hidden; display:grid; grid-template-columns: 270px 1fr; transition: grid-template-columns .5s;
    background: radial-gradient(ellipse at 50% 40%, #f4e7c6 0%, #ecd9ad 50%, #dfc28c 82%, #c49b5e 100%);
    box-shadow: 0 3px 14px rgba(0,0,0,.45); font-family:'IM Fell English', Georgia, serif; color:#3b2412; }
  .wrap.folded { grid-template-columns: 46px 1fr; }
  .wrap > .side, .wrap > .main { position:relative; z-index:2; }
  ${PAPER_CSS}
  .side { padding:14px 12px; border-right:1px solid rgba(59,36,18,.3);
    display:flex; flex-direction:column; gap:12px; min-width:0; overflow:hidden; }
  .folded .side > :not(.fold) { display:none; }
  .titlebox { border:1px solid #3b2412; outline:1px solid #3b2412; outline-offset:-5px; padding:12px 10px 10px; text-align:center; }
  .kicker { font-family:'IM Fell English SC', serif; letter-spacing:.18em; font-size:12px; opacity:.75; }
  .title { font-family:'Grenze Gotisch', 'IM Fell English', serif; font-weight:500; font-size:34px; line-height:1.05; margin:4px 0; cursor:pointer; user-select:none; }
  .flourish { width:70%; height:8px; margin:0 auto; display:block; }
  .by { font-style:italic; font-size:12.5px; opacity:.75; }
  .pill { font-family:inherit; font-size:15px; color:#3b2412; background:rgba(246,236,210,.5); border:1px solid #3b2412; border-radius:999px; padding:6px 14px; cursor:pointer; margin-top:8px; }
  .pill:hover { background:rgba(246,236,210,.9); }
  h3 { font-family:'IM Fell English SC', serif; font-weight:normal; letter-spacing:.2em; margin:0; font-size:15px; display:flex; justify-content:space-between; align-items:baseline; }
  h3 small { font-family:'IM Fell English', serif; font-style:italic; letter-spacing:0; font-size:12px; opacity:.7; }
  .spells { display:flex; flex-direction:column; gap:7px; }
  .spell { display:grid; grid-template-columns: 22px 1fr auto; align-items:center; gap:8px; text-align:left; font-family:inherit; color:#3b2412;
    background:rgba(246,236,210,.4); border:1px solid rgba(59,36,18,.6); border-radius:8px; padding:7px 10px; cursor:pointer; box-shadow: 0 1px 0 rgba(59,36,18,.25); }
  .spell:hover { background:rgba(246,236,210,.8); }
  .spell .n { font-size:16px; line-height:1.1; }
  .spell .s { display:block; font-style:italic; font-size:11.5px; opacity:.65; }
  .spell .c { font-style:italic; font-size:12px; opacity:.7; }
  .spell.armed { background:#f6e3b0; border-color:#8a5a1c; }
  .spell.cast { animation: cast .9s ease-out; }
  @keyframes cast { 0%{box-shadow:0 0 0 0 rgba(242,178,51,.9)} 100%{box-shadow:0 0 0 18px rgba(242,178,51,0)} }
  .key { display:grid; grid-template-columns: 1fr 1fr; gap:6px 8px; font-size:13px; }
  .key span { display:flex; align-items:center; gap:6px; }
  .key svg { width:20px; height:20px; flex:none; }
  .fold { margin-top:auto; font-family:inherit; font-style:italic; font-size:14px; color:#3b2412; background:none; border:1px solid rgba(59,36,18,.5); border-radius:999px; padding:6px 10px; cursor:pointer; white-space:nowrap; }
  .folded .fold { writing-mode: vertical-rl; padding:12px 4px; margin-top:0; }
  .main { padding:8px 12px 6px; min-width:0; }
  .head { display:flex; justify-content:center; align-items:baseline; gap:10px; font-family:'IM Fell English SC', serif; letter-spacing:.25em; font-size:clamp(14px,2vw,20px); }
  .head i { font-family:'IM Fell English', serif; letter-spacing:0; font-size:.8em; opacity:.75; }
  svg.map { width:100%; height:auto; display:block; }
  .mapbox { position:relative; }
  svg.map:not(.over) { will-change:transform; }
  svg.map.over { position:absolute; inset:0; height:100%; pointer-events:none; will-change:transform; }
  svg.over .candle, svg.over .eye, svg.over .tv, svg.over .rocky, svg.over .mnote, svg.over .hearth, svg.over .broom { pointer-events:auto; }
  .legend { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 18px; font-size:14px; padding:2px 0 4px; }
  .legend b { font-family:'IM Fell English SC', serif; font-weight:normal; }
  .away { opacity:.55; font-style:italic; }
  @container (max-width: 760px) {
    .wrap, .wrap.folded { grid-template-columns: 1fr; }
    .side { order:2; border-right:none; border-top:1px solid rgba(59,36,18,.3); }
    .folded .side > :not(.fold) { display:flex; }
    .fold { display:none; }
    .title { font-size:24px; }
  }
  /* ---- phones: one sheet for a cover, a bigger map you can pinch and pan, compact spells ---- */
  .pcover, .unzoom { display:none; }
  @container (max-width: 600px) {
    .wrap { perspective:none; }
    .flap, .fmask { display:none !important; }
    .pcover { position:absolute; inset:0; z-index:11; flex-direction:column; align-items:center; padding:34px 7% 0; transform-origin:50% 0;
      background-image: var(--mm-paper, none), radial-gradient(ellipse at 50% 30%, #f4e7c6 0%, #ecd9ad 50%, #dfc28c 82%, #c49b5e 100%);
      background-size: cover, 100% 100%; background-position: center top; background-blend-mode: multiply;
      box-shadow: inset 0 0 60px rgba(110,65,20,.4); }
    .pcover.shut { display:flex; }
    .pcover .frame { border:1.5px solid #3b2412; outline:1px solid #3b2412; outline-offset:-7px; padding:22px 14px 18px; width:100%; text-align:center; }
    .pcover .k { font-family:'IM Fell English SC', serif; letter-spacing:.3em; font-size:11px; opacity:.8; }
    .pcover .t { font-family:'Grenze Gotisch', 'IM Fell English', serif; font-size:40px; line-height:1; margin:8px 0; }
    .pcover svg { width:70%; height:10px; }
    .pcover .who { font-style:italic; font-size:13px; opacity:.8; margin-top:6px; }
    .pcover .hint { font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:15px; color:#5a3818; margin-top:10px; }
    .pcover .swear { position:relative; left:auto; bottom:auto; width:100%; margin-top:34px; }
    .pcover .swear .oath { font-size:clamp(14px,5.2cqw,22px); }
    .pcover .swear .track { width:86%; height:22px; }
    .pcover .swear .wax { width:64px; }
    .main { padding:6px 0 4px; overflow:hidden; }
    .head { flex-wrap:wrap; gap:2px 10px; letter-spacing:.18em; font-size:14px; padding:0 8px; }
    .mapwin { position:relative; overflow:hidden; }
    .mapbox { transform-origin:0 0; touch-action:pan-y; }
    .mapbox.zoomed { touch-action:none; }
    .unzoom { position:absolute; z-index:4; right:8px; top:6px; font-family:'IM Fell English', serif; font-style:italic; font-size:13px; color:#3b2412;
      background:rgba(246,236,210,.92); border:1px solid #3b2412; border-radius:999px; padding:4px 10px; }
    .main.zoomed .unzoom { display:block; }
    .legend { font-size:12.5px; gap:2px 12px; }
    .side { padding:12px 10px; gap:10px; }
    .titlebox { padding:8px 8px 8px; } .title { font-size:26px; } .by { display:none; }
    .spells { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
    .spell { grid-template-columns:18px 1fr; padding:7px 8px; gap:6px; }
    .spell .c { display:none; } .spell .n { font-size:14px; } .spell .s { font-size:10.5px; }
    .key { font-size:12px; }
    .pop { position:fixed; z-index:1000; }
  }
  .bake { pointer-events:none; }
  .wall { fill:none; stroke:#3b2412; stroke-linejoin:round; stroke-linecap:round; }
  .sk { fill:none; stroke:#4a2e16; stroke-width:1.1; stroke-linecap:round; stroke-linejoin:round; }
  .room { cursor:pointer; }
  .room:hover .hit { fill: rgba(120,70,20,.08); }
  .hit { fill: transparent; }
  .rib { fill:#f1e2bd; stroke:#3b2412; stroke-width:1; }
  .lbl.small .rname { font-size:9.5px; letter-spacing:.04em; }
  .lbl.narrow .rname { font-size:8px; letter-spacing:.02em; }
  .rname { font-family:'IM Fell English SC', serif; font-size:14px; fill:#2a170a; text-anchor:middle; letter-spacing:.08em; }
  .temp { font-style:italic; font-size:11px; fill:#5a3a1c; text-anchor:middle; }
  .print { fill:#2a170a; opacity:0; transition: opacity .25s; }
  .print.fade { transition: opacity 7s ease-in; }
  .tag { transition: transform ${STEP_MS}ms linear; pointer-events:none; }
  .tagtext { font-style:italic; font-size:14px; fill:#2a170a; text-anchor:middle; }
  .banner { fill:#f1e0b8; stroke:#3b2412; stroke-width:1; }
  .idle { animation: shuffle 2.4s ease-in-out infinite; }
  .idle.r { animation-delay: 1.2s; }
  @keyframes shuffle { 0%,60%,100%{opacity:.9} 30%{opacity:.35} }
  .candle { cursor:pointer; }
  .candle .flame { transform-box: fill-box; transform-origin: 50% 100%; animation: flicker 1.6s ease-in-out infinite alternate; }
  .halo { transition: opacity .8s; pointer-events:none; }
  .candle:not(.lit) .flame { display:none; }
  .candle.gone { opacity:.35; }
  .candle.gone .body { stroke-dasharray: 2 2; }
  @keyframes flicker { 0%{transform:scale(1,1) rotate(-3deg)} 40%{transform:scale(.9,1.1) rotate(3deg)} 70%{transform:scale(1.06,.94) rotate(-1deg)} 100%{transform:scale(.95,1.05) rotate(2deg)} }
  .eye { cursor:pointer; }
  .eye .lid { fill:#f6ecd2; stroke:#3b2412; stroke-width:1.2; }
  .eye .pupil { fill:#3b2412; transition: fill .4s; }
  .eye.alert .pupil { fill:#7a1f10; }
  .eye.alert .lid-g { transform-box: fill-box; transform-origin:center; animation: blink 3s infinite; }
  @keyframes blink { 0%,92%,100%{transform:scaleY(1)} 95%{transform:scaleY(.1)} }
  .note { animation: float 2.6s ease-in-out infinite; pointer-events:none; }
  @keyframes float { 0%,100%{transform:translateY(0) rotate(-6deg)} 50%{transform:translateY(-6px) rotate(6deg)} }
  .rocky { cursor:pointer; }
  .hearth { cursor:pointer; }
  .broom { cursor:pointer; transition: opacity 1s ease; }
  .broom .bname { font-family:'IM Fell English', serif; font-style:italic; font-size:11px; fill:#3b2412; paint-order:stroke; stroke:#f1e2bd; stroke-width:3px; }
  .broom.home .fly { animation: hover 3.6s ease-in-out infinite; }
  .broom.home .bshadow { animation: hovershadow 3.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .broom.away .fly, .broom.away .bshadow { display:none; }   /* car gone: only "… · out flying" is left */
  .broom.away .bname { opacity:.6; }
  @keyframes hover { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3.5px); } }
  @keyframes hovershadow { 0%,100% { transform: scale(1); opacity:.16; } 50% { transform: scale(.88); opacity:.1; } }
  .hearth .fire, .hearth .hglow { opacity:0; transition: opacity 1.2s ease; }
  .hearth .embers { fill:#9a3412; opacity:.45; }
  .hearth.roar .fire { opacity:1; } .hearth.roar .hglow { opacity:1; animation: hearthglow 2.4s ease-in-out infinite; }
  .hearth.roar .embers { fill:#f28c28; opacity:.9; }
  .hearth .fl { transform-box: fill-box; transform-origin: 50% 100%; animation: flick .42s ease-in-out infinite alternate; }
  @keyframes flick { 0% { transform: scale(.88,.9) skewX(-4deg); } 50% { transform: scale(1.04,1.12) skewX(3deg); } 100% { transform: scale(.95,1.02) skewX(-2deg); } }
  @keyframes hearthglow { 0%,100% { opacity:.75; } 50% { opacity:1; } }
  .rocky.cleaning .bot { animation: wander 6s ease-in-out infinite; }
  @keyframes wander { 0%{transform:translate(0,0)} 25%{transform:translate(18px,6px)} 50%{transform:translate(4px,16px)} 75%{transform:translate(-14px,4px)} 100%{transform:translate(0,0)} }
  .doorlbl { font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:13px; fill:#7a1f10; text-anchor:middle; }
  .walltext { font-family:'IM Fell English', serif; font-style:italic; font-size:3.4px; fill:#2a170a; letter-spacing:.02em; pointer-events:none; }
  .inknote { font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:11px; fill:#5a3818; opacity:.75; text-anchor:middle; stroke:none; }
  .wrap { perspective: 2200px; }
  .flap { position:absolute; top:0; bottom:0; width:33.4%; z-index:8; pointer-events:none; display:none; will-change:transform;
    background: linear-gradient(90deg, rgba(80,50,20,.14), transparent 25%, transparent 75%, rgba(80,50,20,.14)), linear-gradient(180deg, transparent calc(50% - 10px), rgba(70,45,15,.25) 50%, transparent calc(50% + 12px)), radial-gradient(ellipse at 50% 45%, #f2e3bf, #e6d0a0 65%, #cfaa6f);
    box-shadow: inset 0 0 40px rgba(110,65,20,.45), 0 0 24px rgba(0,0,0,.35); }
  .flap.l { left:0; transform-origin: right center; }
  .flap .shade { position:absolute; inset:0; background:#2a1606; opacity:0; pointer-events:none; will-change:opacity; }
  .fmask { position:absolute; top:0; bottom:0; width:33.4%; z-index:9; display:none; pointer-events:none; will-change:transform;
    background: var(--primary-background-color, #111); }
  .fmask.l { left:0; transform-origin:left center; } .fmask.r { right:0; transform-origin:right center; }
  .flap.r { right:0; transform-origin: left center; }
  /* with the Blender parchment, each flap is its own third of the same sheet (same base tint, multiplied like the open map) */
  .wrap.hasPaper .flap { background-image: var(--mm-paper), radial-gradient(ellipse at 50% 40%, #f4e7c6 0%, #ecd9ad 50%, #dfc28c 82%, #c49b5e 100%);
    background-size: 300% 100%; background-repeat:no-repeat; background-blend-mode: multiply; box-shadow: 0 0 24px rgba(0,0,0,.35); }
  .wrap.hasPaper .flap.l { background-position: 0% 0%; } .wrap.hasPaper .flap.r { background-position: 100% 0%; }
  .print.gold { fill:#c8901e; }
  .main { position:relative; }
  .banner-spell { position:absolute; left:50%; top:4px; z-index:9; pointer-events:none; white-space:nowrap; padding:6px 34px; opacity:0;
    font-family:'IM Fell English SC', serif; letter-spacing:.18em; font-size:18px; color:#f6e7c1; background:linear-gradient(#7a2418,#5e1a10);
    clip-path: polygon(0 0,100% 0,95% 50%,100% 100%,0 100%,5% 50%); box-shadow: 0 2px 8px rgba(0,0,0,.4); transform:translateX(-50%); }
  .pop { position:absolute; inset:0; z-index:10; display:none; align-items:center; justify-content:center; background:rgba(40,24,8,.28); }
  .pop.open { display:flex; }
  .card2 { width:min(400px,92%); background: radial-gradient(ellipse at 50% 30%, #f8eed4, #ead6a6 85%); border:1px solid #3b2412; outline:1px solid #3b2412; outline-offset:-6px;
    border-radius:6px; padding:20px 22px 16px; box-shadow: 0 12px 40px rgba(0,0,0,.45); color:#3b2412; }
  .card2 h2 { margin:0; font-family:'IM Fell English SC', serif; font-weight:normal; font-size:23px; letter-spacing:.05em; }
  .card2 .subt { font-style:italic; opacity:.75; margin:2px 0 14px; font-size:14.5px; }
  .card2 .lbl2 { font-family:'IM Fell English SC', serif; letter-spacing:.15em; font-size:12px; opacity:.7; margin:12px 0 2px; }
  .btn { font-family:'IM Fell English', Georgia, serif; font-size:15px; color:#3b2412; background:rgba(246,236,210,.75); border:1px solid #3b2412; border-radius:12px; padding:8px 12px; cursor:pointer; }
  .btn:active { background:#f1d99a; }
  .btn.close { margin-top:16px; width:100%; }
  .pad { display:grid; grid-template-columns: repeat(3, 50px); grid-template-rows: repeat(3, 50px); gap:6px; }
  .pad .btn { padding:0; border-radius:50%; }
  .row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
  .remote { display:flex; gap:18px; align-items:center; }
  .side-btns { display:flex; flex-direction:column; gap:8px; flex:1; }
  input[type=range].ink { width:100%; accent-color:#7a4a1e; }
  .campic { width:100%; border:1px solid #3b2412; border-radius:4px; display:block; filter: sepia(.3) contrast(1.05); min-height:140px; background:#d9c49a; }
  .tv { cursor:pointer; }
  .tv .scr { fill:#f1e2bd; transition: fill .6s; }
  .tv.on .scr { fill:#9fc3d8; }
  .tv.on .glowscr { opacity:.7; }
  .glowscr { opacity:0; transition: opacity .6s; }
  .mnote { cursor:pointer; }
  .leaf { transform-origin:0 0; transition: transform .8s cubic-bezier(.3,.7,.3,1); }
  .leaf line { stroke:#3b2412; stroke-width:2.4; stroke-linecap:round; transition: stroke .6s; }
  .leaf.open line { stroke:#9a2a14; }
  .leaf.unk { opacity:.35; }
  .thresh { stroke:#8a6a44; stroke-width:2.2; stroke-linecap:round; opacity:.7; }
  .gdoor { cursor:pointer; pointer-events:auto; }
  .gdoor .panel { fill:#c9a46a; stroke:#3b2412; stroke-width:1.4; }
  .gdoor .seam { stroke:#3b2412; stroke-width:.7; vector-effect:non-scaling-stroke; }
  .gdoor .down { transition: opacity .6s ease; }
  .gdoor .up { transform-box: fill-box; transform-origin: 100% 50%; transform: scaleX(0); opacity:0; transition: transform 1.6s cubic-bezier(.4,.1,.3,1), opacity .5s; }
  .gdoor .over { fill: rgba(154,42,20,.07); stroke:#9a2a14; stroke-width:1.4; stroke-dasharray:4 3; vector-effect:non-scaling-stroke; }
  .gdoor .up .seam { stroke:#9a2a14; opacity:.55; }
  .gdoor.open .up { transform: scaleX(1); opacity:1; } .gdoor.open .down { opacity:0; }
  .gdoor.moving .up { animation: gdoorpulse 1s ease-in-out infinite; }
  @keyframes gdoorpulse { 50% { opacity:.55; } }
  .gdoor.unk { opacity:.35; }
  .win { opacity:0; transition: opacity .7s; pointer-events:none; }
  .win.open { opacity:1; }
  .win.unk { opacity:.3; }
  .win .sash { stroke:#9a2a14; stroke-width:3.2; stroke-linecap:round; fill:none; }
  .win.unk .sash { stroke:#3b2412; stroke-dasharray:2 3; }
  .win .air { stroke:#9a2a14; stroke-width:.9; fill:none; opacity:.8; stroke-linecap:round; }
  .win.unk .air { display:none; }
  /* ---- the sky over the parchment ---- */
  .sky { position:absolute; inset:0; z-index:9; /* above the cover flaps (8) so folded paper gets the same dusk/night tint; .fmask (9, later) stays on top */ pointer-events:none; mix-blend-mode:multiply; opacity:0; transition: opacity 4s;
    background: radial-gradient(ellipse 75% 65% at 55% 50%, rgba(92,92,150,.55), rgba(40,32,80,.85)); }
  .wrap.dusk .sky { opacity:.32; }
  .wrap.night .sky { opacity:.5; }
  .wrap.overcast:not(.night) .sky { opacity:.16; }
  .wx { position:absolute; inset:0; z-index:6; pointer-events:none; overflow:hidden; }
  .wx i { position:absolute; left:-80px; right:-80px; top:-80px; bottom:0; display:none; will-change:transform; }
  .rain .wx .w1, .rain .wx .w2 { display:block; background-image:${RAIN_TILE}; }
  .wx .w1 { background-size:60px 60px; opacity:.7; animation: fall60 .55s linear infinite; }
  .wx .w2 { background-size:60px 60px; background-position:27px 31px; opacity:.3; animation: fall60 .8s linear infinite; }
  .heavy .wx .w1 { opacity:.75; animation-duration:.4s; } .heavy .wx .w2 { opacity:.5; animation-duration:.6s; }
  .snow .wx .w3 { display:block; background-image:${SNOW_TILE}; background-size:80px 80px; animation: drift80 7s linear infinite; }
  .snow .wx .w4 { display:block; background-image:${SNOW_TILE}; background-size:80px 80px; background-position:40px 30px; opacity:.6; transform:scale(.7); animation: drift80 11s linear infinite; }
  .fog .wx .w5 { display:block; inset:-20% -50%; animation: mist 38s ease-in-out infinite alternate;
    background: radial-gradient(ellipse 30% 18% at 25% 40%, rgba(250,244,230,.75), transparent 70%), radial-gradient(ellipse 28% 16% at 70% 65%, rgba(250,244,230,.7), transparent 70%), radial-gradient(ellipse 35% 20% at 50% 15%, rgba(250,244,230,.55), transparent 70%); }
  .wx .flash { position:absolute; inset:0; background:#fff8e6; opacity:0; display:none; }
  .storm .wx .flash { display:block; animation: flash 9s infinite; }
  @keyframes fall60 { from { transform:translate(0,0); } to { transform:translate(-16px,60px); } }
  @keyframes drift80 { from { transform:translate(0,0); } to { transform:translate(0,80px); } }
  @keyframes mist { from { transform:translateX(-8%); } to { transform:translateX(8%); } }
  @keyframes flash { 0%,61%,63.5%,66%,100% { opacity:0; } 62% { opacity:.55; } 64.5% { opacity:.35; } }
  .skynote { font-family:'IM Fell English', serif; letter-spacing:0; font-size:.8em; opacity:.75; font-style:italic; }
  @media (prefers-reduced-motion: reduce) { .wx i, .wx .flash, .hearth .fl, .hearth .hglow, .broom .fly, .broom .bshadow { animation:none !important; } }
  /* ---- beyond the grounds: whoever is away ---- */
  .abroad { display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-start; gap:6px 26px; padding:4px 0 2px; }
  .abroad:empty { display:none; }
  .abroad .hd { width:100%; text-align:center; font-family:'IM Fell English SC', serif; letter-spacing:.25em; font-size:12px; opacity:.7; }
  .tok { display:flex; align-items:center; gap:7px; }
  .tok svg { width:22px; height:26px; flex:none; }
  .tok .nm { font-family:'IM Fell English SC', serif; font-size:15px; line-height:1; }
  .tok .where { display:block; font-style:italic; font-size:12.5px; opacity:.75; }
  .tok .warn { color:#7a1f10; font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:13px; opacity:1; }
  .tok.lost svg { opacity:.4; }
  .tok.lost .nm { text-decoration: line-through dotted rgba(59,36,18,.6); }
  /* ---- the oath: swipe along the worn groove and the words write themselves in ink; finish it and the map opens ---- */
  .swear { position:absolute; left:33.3%; width:33.4%; bottom:9%; z-index:12; display:none; flex-direction:column; align-items:center; gap:6px;
    padding:14px 0 6px; touch-action:none; user-select:none; -webkit-user-select:none; cursor:grab; outline:none; --p:0; }
  .swear:active { cursor:grabbing; }
  .swear .oath { position:relative; height:1.5em; font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:clamp(13px,1.85cqw,26px); color:#2a1606; white-space:nowrap; line-height:1.4; }
  .swear .ink { display:inline-block; clip-path: inset(-40% calc((1 - var(--p)) * 100%) -40% 0); text-shadow: 0 0 calc(var(--p) * 6px) rgba(224,168,58,.55); }
  .swear .track { position:relative; width:72%; height:18px; }
  .swear .groove { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
  .swear .gold { clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0); opacity:calc(.25 + var(--p) * .75); }
  .swear .ember { position:absolute; top:50%; left:calc(4% + var(--p) * 92%); width:12px; height:12px; margin:-6px 0 0 -6px; border-radius:50%;
    background:radial-gradient(circle, #fffbe0 0%, #ffd56a 35%, rgba(255,170,40,.0) 70%); box-shadow:0 0 10px 4px rgba(255,190,70,.55), 0 0 22px 8px rgba(255,160,40,.25);
    opacity:.55; animation: emberflick 1.6s ease-in-out infinite; pointer-events:none; }
  .swear.going .ember { opacity:1; animation-duration:.35s; }
  @keyframes emberflick { 0%,100% { transform:scale(.85); } 50% { transform:scale(1.15); } }
  .swear .wax { width:clamp(44px,4.6cqw,64px); height:auto; margin-top:4px; filter:drop-shadow(0 3px 3px rgba(40,10,0,.45)); transition: filter .6s, transform .6s; }
  .swear .wax .m { fill:#7a1c0e; }
  .swear .wax .m.dark { fill:#2a0702; opacity:.9; } .swear .wax .m.lite { fill:#f7b49a; opacity:.7; }
  .swear.going .wax { filter:drop-shadow(0 3px 3px rgba(40,10,0,.45)) drop-shadow(0 0 calc(var(--p) * 14px) rgba(255,190,70,.8)); }
  .swear .ask { font-family:'IM Fell English SC', serif; letter-spacing:.28em; font-size:clamp(8px,1.05cqw,12px); color:#5a3818; opacity:.75; transition:opacity .3s; }
  .swear.back .ink, .swear.back .gold { transition: clip-path .5s ease, opacity .5s ease; } .swear.back .ember { transition: left .5s ease; }
  .swear.going .ask, .swear.done .ask { opacity:0; }
  .swear.done { pointer-events:none; opacity:0; transition: opacity .7s ease 1.1s; }
  .swear.done .ink { color:#3b1d08; animation: oathglow 1.5s ease; }
  .swear.done .wax { transform:scale(1.12); filter:drop-shadow(0 0 16px rgba(255,200,80,.95)) drop-shadow(0 0 4px rgba(255,240,190,.9)); }
  .swear.done .ember { opacity:0; transition:opacity .4s; }
  @keyframes oathglow { 0% { text-shadow:0 0 0 rgba(242,178,51,0); } 35% { text-shadow:0 0 16px rgba(242,178,51,1), 0 0 4px rgba(255,236,170,.95); } 100% { text-shadow:0 0 6px rgba(242,178,51,.4); } }
  .swear .sealbox { position:relative; display:flex; }
  .swear .burst { position:absolute; left:50%; top:55%; width:0; height:0; pointer-events:none; }
  .swear .burst i { position:absolute; width:5px; height:5px; margin:-2.5px; border-radius:50%; background:#ffe08a; box-shadow:0 0 8px 2px rgba(255,200,80,.8);
    animation: mote 1.1s cubic-bezier(.2,.7,.3,1) forwards; }
  @keyframes mote { 0% { transform:translate(0,0) scale(1); opacity:1; } 100% { transform:translate(var(--dx),var(--dy)) scale(.2); opacity:0; } }
  /* ---- the cover, seen while the map is folded shut ---- */
  .flap .face { position:absolute; inset:0; display:none; transform:scaleX(-1); align-items:center; justify-content:center; }
  .flap.back .face { display:flex; }
  .flap .face.cover { flex-direction:column; text-align:center; gap:6px; padding:clamp(40px,9%,150px) 10% 0; justify-content:flex-start; }
  .cover .frame { border:1.5px solid #3b2412; outline:1px solid #3b2412; outline-offset:-7px; padding:22px 14px 18px; width:100%; }
  .cover .k { font-family:'IM Fell English SC', serif; letter-spacing:.3em; font-size:clamp(9px,1.3cqw,14px); opacity:.8; }
  .cover .t { font-family:'Grenze Gotisch', 'IM Fell English', serif; font-size:clamp(22px,4.2cqw,52px); line-height:1; margin:8px 0; }
  .cover .who { font-style:italic; font-size:clamp(10px,1.4cqw,15px); opacity:.8; }
  .cover .hint { font-family:'La Belle Aurore', 'IM Fell English', serif; font-size:clamp(10px,1.5cqw,16px); color:#5a3818; margin-top:10px; }
  .cover svg { width:60%; height:10px; }
  .seal { width:22%; aspect-ratio:1; border-radius:50%; background: radial-gradient(circle at 40% 35%, #b4402c, #7a1f10 60%, #5a150a);
    box-shadow: 0 2px 6px rgba(0,0,0,.4), inset 0 0 0 4px rgba(90,21,10,.6); color:#f1d9b5; display:flex; align-items:center; justify-content:center;
    font-family:'Grenze Gotisch', serif; font-size:clamp(18px,3.4cqw,40px); }
</style>
<div class="wrap ${folded ? "folded" : ""}">
  <svg class="mottle" preserveAspectRatio="none" viewBox="0 0 100 100">
    <filter id="mot" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="4" seed="11"/>
      <feColorMatrix values="0 0 0 0 .55  0 0 0 0 .38  0 0 0 0 .18  0 0 0 -1.5 .95"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4"/>
      <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .22 0"/>
    </filter>
    <rect width="100" height="100" filter="url(#mot)" opacity=".55"/>
    <rect width="100" height="100" filter="url(#grain)"/>
    <g fill="#2a170a" opacity=".55">
      <circle cx="47.5" cy="23" r=".25"/><circle cx="48.2" cy="24.4" r=".15"/><circle cx="71" cy="20" r=".2"/><circle cx="73" cy="27" r=".3"/>
      <circle cx="12" cy="61" r=".18"/><circle cx="88" cy="83" r=".22"/><circle cx="35" cy="91" r=".15"/><circle cx="61" cy="47" r=".12"/>
    </g>
  </svg>
  <div class="paper"></div>
  <div class="sky"></div>
  <div class="wx"><i class="w1"></i><i class="w2"></i><i class="w3"></i><i class="w4"></i><i class="w5"></i><div class="flash"></div></div>
  <div class="motes"></div>
  <div class="fmask l"></div><div class="fmask r"></div>
  <div class="flap l"><div class="face"><div class="seal">M</div></div><div class="shade"></div></div>
  <div class="flap r"><div class="face cover"><div class="frame">
    <div class="k">THE FAMILY</div>
    <div class="t">Map of the House</div>
    <svg viewBox="0 0 200 10"><path d="M5,5 C50,-1 90,11 100,5 C110,-1 150,11 195,5" fill="none" stroke="#3b2412" stroke-width="1"/><circle cx="100" cy="5" r="2.2" fill="#3b2412"/></svg>
    <div class="who">Alex · Sam · Riley · Jordan</div>
    <div class="hint">open, and see who wanders</div>
  </div></div><div class="shade"></div></div>
  <div class="pcover"><div class="frame">
    <div class="k">THE FAMILY</div>
    <div class="t">Map of the House</div>
    <svg viewBox="0 0 200 10"><path d="M5,5 C50,-1 90,11 100,5 C110,-1 150,11 195,5" fill="none" stroke="#3b2412" stroke-width="1"/><circle cx="100" cy="5" r="2.2" fill="#3b2412"/></svg>
    <div class="who">Alex · Sam · Riley · Jordan</div>
    <div class="hint">open, and see who wanders</div>
  </div></div>
  <div class="swear" role="slider" tabindex="0" aria-label="Swipe right to swear: I solemnly swear I'm up to no good" aria-valuemin="0" aria-valuemax="100">
    <div class="oath"><span class="ink">I solemnly swear I'm up to no good.</span></div>
    <div class="track">
      <svg class="groove" viewBox="0 0 300 18" preserveAspectRatio="none">
        <defs>
          <filter id="gdistress" x="-5%" y="-80%" width="110%" height="260%"><feTurbulence type="fractalNoise" baseFrequency="0.09 0.7" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
          <filter id="gpits"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .09  0 0 0 0 .03  0 0 0 -2.4 1.25"/><feComposite in2="SourceGraphic" operator="in"/></filter>
          <linearGradient id="ggold" x1="0" x2="1"><stop offset="0" stop-color="#8a5a1a"/><stop offset=".7" stop-color="#e0a83a"/><stop offset="1" stop-color="#fff1b8"/></linearGradient>
          <clipPath id="gclip"><rect x="6" y="5.5" width="288" height="7" rx="3.5"/></clipPath>
        </defs>
        <g filter="url(#gdistress)">
          <rect x="6" y="5" width="288" height="8" rx="4" fill="#5a3818" opacity=".28"/>
          <path d="M8,6.2 C80,5.4 160,6.6 292,5.8" stroke="#2a1606" stroke-width="1.6" fill="none" opacity=".55"/>
          <path d="M9,12.6 C90,13.2 170,12.2 291,12.9" stroke="#fff3d6" stroke-width="1.2" fill="none" opacity=".55"/>
          <path d="M54,4.4 l3,2.2 M131,13.4 l4,-2 M203,4.6 l-2,2.6 M248,13.2 l3,-1.8" stroke="#2a1606" stroke-width=".7" opacity=".45"/>
        </g>
        <rect x="6" y="5" width="288" height="8" fill="#000" filter="url(#gpits)" opacity=".35" clip-path="url(#gclip)"/>
        <g clip-path="url(#gclip)"><rect class="gold" x="6" y="5" width="288" height="8" fill="url(#ggold)"/></g>
      </svg>
      <div class="ember"></div>
    </div>
    <div class="sealbox"><svg class="wax" viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="waxg" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#d2583c"/><stop offset=".45" stop-color="#a02c17"/><stop offset="1" stop-color="#5a140a"/></radialGradient>
        <radialGradient id="waxp" cx="60%" cy="66%" r="70%"><stop offset="0" stop-color="#b8402a"/><stop offset="1" stop-color="#6e1a0c"/></radialGradient>
        <filter id="waxrough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
      </defs>
      <path filter="url(#waxrough)" fill="url(#waxg)" d="M0,-41 C14,-43 27,-37 35,-26 C43,-15 44,-2 41,10 C40,22 33,33 21,39 C9,44 -6,44 -18,39 C-31,35 -40,24 -42,11 C-45,-2 -41,-17 -33,-28 C-25,-38 -13,-40 0,-41 Z"/>
      <circle r="27" fill="url(#waxp)"/>
      <circle r="27" fill="none" stroke="#3d0d05" stroke-width="2.4" opacity=".55"/>
      <circle r="28.6" fill="none" stroke="#f0a080" stroke-width="1.1" opacity=".35" stroke-dasharray="40 14 26 18"/>
      <path id="mmglyph" class="m lite" transform="translate(.9,1.1) translate(-20.5,-19.2) scale(.43)" d="M45,6 C30,10 22,21 22,35 L22,55 C22,66 15,74 3,81 C18,83 31,77 35,67 C37,61 37,52 37,43 L37,23 C39,16 44,12 51,9 Z M22,43 C17,40 11,40 7,44 C10,45 12,47 12,51 C15,48 19,48 22,51 Z M47,11 L56,5 L62,12 L62,63 L68,71 L59,79 L50,70 L50,24 C50,19 49,15 47,11 Z M62,16 C67,9 74,6 80,9 L87,3 L92,8 L85,14 L85,61 L93,69 L84,77 L76,68 L76,23 C73,18 67,18 62,23 Z"/><use href="#mmglyph" class="m dark" transform="translate(-1.6,-2)"/><use href="#mmglyph" class="m" transform="translate(-.8,-1)"/><path transform="translate(-20.5,-19.2) scale(.43)" d="M31,20 C28,30 28,50 30,62" stroke="#c4553a" stroke-width="1.6" fill="none" opacity=".8"/>
      <ellipse cx="-14" cy="-24" rx="9" ry="4" fill="#fff" opacity=".16" transform="rotate(-28)"/>
    </svg><div class="burst"></div></div>
    <div class="ask">swipe to swear</div>
  </div>
  <div class="side">
    <div class="titlebox">
      <div class="kicker">THE FAMILY'S</div>
      <div class="title">Map of the House</div>
      <svg class="flourish" viewBox="0 0 200 8"><path d="M5,4 C50,-2 90,10 100,4 C110,-2 150,10 195,4" fill="none" stroke="#3b2412" stroke-width="1"/></svg>
      <div class="by">inked by the house itself</div>
      <button class="pill redraw">&#x21bb; Draw it again</button>
    </div>
    <h3>SPELLS <small>tap twice to cast</small></h3>
    <div class="spells"></div>
    <h3>THE KEY</h3>
    <div class="key">
      <span>${ICONS.burns} a candle burns</span><span>${ICONS.sleeps} a candle sleeps</span>
      <span>${ICONS.reach} out of reach</span><span>${ICONS.about} someone is about</span>
      <span>${ICONS.watches} something watches</span><span>${ICONS.music} music plays</span>
      <span>${ICONS.rocky} Rocky sweeps</span><span>${ICONS.tv} a screen glows</span>
    </div>
    <button class="fold">${folded ? "unfold the spells" : "&#x2039; Fold the spells away"}</button>
  </div>
  <div class="pop"><div class="card2"></div></div>
  <div class="main">
    <div class="banner-spell"></div>
    <div class="head">THE GROUND FLOOR <i class="lit"></i> <span class="skynote"></span></div>
    <div class="mapwin"><button class="unzoom">&#x2922; the whole house</button>
    <div class="mapbox"><svg class="map" viewBox="20 10 880 835" preserveAspectRatio="xMidYMid meet"></svg><svg class="map over" viewBox="20 10 880 835" preserveAspectRatio="xMidYMid meet"></svg></div></div>
    <div class="legend"></div>
    <div class="abroad"></div>
  </div>
</div>`;
    this._wrap = root.querySelector(".wrap");
    this._side = root.querySelector(".side");
    // Blender-rendered parchment (/config/www/marauders, see assets/parchment.py); if it can't load, the drawn paper stays
    const paperUrl = this._config?.paper ?? window.MM_PAPER ?? "/local/marauders/parchment.jpg?v=1";
    if (paperUrl) { const im = new Image(); im.onload = () => { this._wrap.style.setProperty("--mm-paper", `url("${paperUrl}")`); this._wrap.classList.add("hasPaper"); }; im.src = paperUrl; }
    this._flapL = root.querySelector(".flap.l"); this._flapR = root.querySelector(".flap.r");
    this._popEl = root.querySelector(".pop");
    this._popEl.addEventListener("click", (e) => { if (e.target === this._popEl) this._closePop(); });
    this._buildMap(root.querySelector("svg.map"));
    this._buildSpells(root.querySelector(".spells"));
    root.querySelector(".redraw").addEventListener("click", () => this._draw());
    this._wireSwear(root.querySelector(".swear"));
    this._wireZoom(root.querySelector(".mapbox"), root.querySelector(".main"));
    root.querySelector(".fold").addEventListener("click", () => {
      const f = !this._wrap.classList.contains("folded");
      this._wrap.classList.toggle("folded", f);
      root.querySelector(".fold").innerHTML = f ? "unfold the spells" : "&#x2039; Fold the spells away";
      try { localStorage.setItem(FOLD, f ? "1" : "0"); } catch {}
    });
    let taps = 0, tt;
    root.querySelector(".title").addEventListener("click", () => {
      taps++; clearTimeout(tt); tt = setTimeout(() => (taps = 0), 900);
      if (taps >= 3) { taps = 0; this._demo(); }
    });
  }

  _buildMap(svg) {
    this._svg = svg;
    const defs = el("defs", {}, svg);
    defs.innerHTML = `
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="halo"><stop offset="0" stop-color="#ffbe55" stop-opacity=".6"/><stop offset=".5" stop-color="#ffbe55" stop-opacity=".2"/><stop offset="1" stop-color="#ffbe55" stop-opacity="0"/></radialGradient>
      <pattern id="wood" width="60" height="11" patternUnits="userSpaceOnUse">
        <line x1="0" y1="10.5" x2="60" y2="10.5" stroke="#6b4423" stroke-width=".5" opacity=".45"/>
        <line x1="22" y1="0" x2="22" y2="11" stroke="#6b4423" stroke-width=".4" opacity=".35"/>
        <path d="M30,4 q6,-2 12,0 t12,0" fill="none" stroke="#6b4423" stroke-width=".3" opacity=".25"/></pattern>
      <pattern id="tile" width="56" height="56" patternUnits="userSpaceOnUse">
        <path d="M53.7,0.9 Q58.9,0.9 58.9,0.3 Q60.7,2.2 61.8,3.5 Q61.8,11.4 61.6,11.4 Q59.8,12.0 58.7,13.0 Q53.4,13.0 53.4,12.7 Q52.9,11.9 51.9,11.0 Q51.9,2.7 52.0,2.7 Q53.2,1.7 53.7,0.9Z M9.0,0.3 Q15.3,0.3 15.3,0.4 Q16.7,1.9 18.7,3.2 Q18.7,10.8 17.5,10.8 Q16.1,11.7 15.3,12.7 Q9.0,12.7 9.0,12.9 Q7.6,11.8 6.5,11.1 Q6.5,3.2 6.0,3.2 Q7.8,2.0 9.0,0.3Z M41.9,0.3 Q47.9,0.3 47.9,0.0 Q48.5,1.6 49.7,2.7 Q49.7,10.6 50.3,10.6 Q49.2,12.6 47.8,13.9 Q43.3,13.9 43.3,13.6 Q41.6,12.5 40.7,11.3 Q40.7,2.2 39.9,2.2 Q40.9,1.4 41.9,0.3Z M50.0,29.1 Q54.8,29.1 54.8,28.4 Q55.5,30.2 56.8,31.3 Q56.8,38.7 57.5,38.7 Q56.4,40.3 55.2,42.0 Q50.0,42.0 50.0,41.5 Q48.9,40.4 47.4,39.2 Q47.4,31.0 47.8,31.0 Q48.9,30.2 50.0,29.1Z M15.8,28.7 Q19.7,28.7 19.7,28.5 Q21.0,30.0 21.9,30.9 Q21.9,38.7 21.5,38.7 Q20.6,40.0 20.0,41.5 Q16.2,41.5 16.2,41.8 Q15.5,40.5 14.2,39.6 Q14.2,31.2 13.6,31.2 Q15.1,30.2 15.8,28.7Z M24.9,29.1 Q32.1,29.1 32.1,29.1 Q33.1,29.7 33.9,30.7 Q33.9,38.5 34.7,38.5 Q32.9,39.8 31.8,41.6 Q26.1,41.6 26.1,42.0 Q24.1,40.6 22.7,39.2 Q22.7,30.9 23.6,30.9 Q24.3,30.0 24.9,29.1Z M-4.7,42.3 Q0.9,42.3 0.9,43.0 Q1.9,43.8 2.9,45.3 Q2.9,53.7 2.4,53.7 Q1.6,54.8 0.9,55.6 Q-4.8,55.6 -4.8,55.7 Q-6.1,54.4 -7.5,53.5 Q-7.5,44.6 -8.0,44.6 Q-6.1,43.6 -4.7,42.3Z M5.5,42.8 Q10.7,42.8 10.7,42.0 Q11.8,43.3 13.2,44.4 Q13.2,52.7 12.5,52.7 Q11.5,53.9 10.3,55.5 Q5.4,55.5 5.4,56.0 Q4.7,54.4 3.7,53.2 Q3.7,44.7 4.0,44.7 Q4.4,43.5 5.5,42.8Z M16.6,43.0 Q20.8,43.0 20.8,43.3 Q22.7,43.9 24.2,44.3 Q24.2,53.1 24.2,53.1 Q22.5,54.6 21.4,56.0 Q15.7,56.0 15.7,55.4 Q15.1,54.2 14.5,53.5 Q14.5,45.5 13.8,45.5 Q14.9,44.3 16.6,43.0Z" fill="#6b4423" opacity=".07"/>
        <path d="M-2.8,0.7 Q3.1,0.7 3.1,1.1 Q3.8,1.5 4.5,2.6 Q4.5,11.6 4.5,11.6 Q3.6,12.0 3.2,12.7 Q-1.6,12.7 -1.6,14.0 Q-3.3,12.6 -4.3,11.3 Q-4.3,2.2 -5.0,2.2 Q-3.9,1.7 -2.8,0.7Z M53.7,0.9 Q58.9,0.9 58.9,0.3 Q60.7,2.2 61.8,3.5 Q61.8,11.4 61.6,11.4 Q59.8,12.0 58.7,13.0 Q53.4,13.0 53.4,12.7 Q52.9,11.9 51.9,11.0 Q51.9,2.7 52.0,2.7 Q53.2,1.7 53.7,0.9Z M9.0,0.3 Q15.3,0.3 15.3,0.4 Q16.7,1.9 18.7,3.2 Q18.7,10.8 17.5,10.8 Q16.1,11.7 15.3,12.7 Q9.0,12.7 9.0,12.9 Q7.6,11.8 6.5,11.1 Q6.5,3.2 6.0,3.2 Q7.8,2.0 9.0,0.3Z M21.1,0.5 Q26.8,0.5 26.8,0.8 Q27.2,2.2 27.9,3.5 Q27.9,10.8 28.1,10.8 Q27.7,11.9 26.6,13.1 Q21.3,13.1 21.3,12.8 Q20.1,12.3 18.8,11.3 Q18.8,3.0 19.0,3.0 Q19.8,1.5 21.1,0.5Z M31.6,0.2 Q37.2,0.2 37.2,1.3 Q38.0,2.2 38.7,3.5 Q38.7,11.3 39.6,11.3 Q38.0,12.2 36.8,12.8 Q31.3,12.8 31.3,14.0 Q30.1,12.5 29.4,11.4 Q29.4,3.3 29.4,3.3 Q30.6,2.0 31.6,0.2Z M41.9,0.3 Q47.9,0.3 47.9,0.0 Q48.5,1.6 49.7,2.7 Q49.7,10.6 50.3,10.6 Q49.2,12.6 47.8,13.9 Q43.3,13.9 43.3,13.6 Q41.6,12.5 40.7,11.3 Q40.7,2.2 39.9,2.2 Q40.9,1.4 41.9,0.3Z M0.6,15.1 Q8.0,15.1 8.0,14.4 Q9.0,16.3 9.9,17.4 Q9.9,25.0 10.1,25.0 Q9.3,26.6 7.8,27.9 Q0.4,27.9 0.4,27.5 Q-0.9,26.6 -2.0,25.3 Q-2.0,16.3 -1.7,16.3 Q-0.5,15.6 0.6,15.1Z M56.5,14.6 Q63.1,14.6 63.1,14.9 Q64.6,15.8 65.6,17.0 Q65.6,24.8 66.2,24.8 Q64.6,25.7 62.7,27.1 Q56.6,27.1 56.6,26.9 Q55.1,26.5 53.7,25.7 Q53.7,16.8 54.3,16.8 Q55.7,16.0 56.5,14.6Z M12.9,14.1 Q21.5,14.1 21.5,15.1 Q23.1,16.5 24.2,17.1 Q24.2,24.8 24.3,24.8 Q22.6,25.8 21.0,27.3 Q12.8,27.3 12.8,26.9 Q11.5,26.4 10.8,25.3 Q10.8,16.6 10.9,16.6 Q11.6,15.5 12.9,14.1Z M26.7,14.6 Q35.9,14.6 35.9,15.1 Q36.9,15.4 38.4,16.3 Q38.4,25.3 38.1,25.3 Q37.3,26.6 36.5,27.5 Q27.4,27.5 27.4,27.8 Q26.3,26.4 25.6,25.4 Q25.6,16.8 24.6,16.8 Q25.5,15.8 26.7,14.6Z M42.6,14.5 Q51.0,14.5 51.0,15.2 Q51.6,16.4 52.2,17.5 Q52.2,24.6 53.1,24.6 Q51.6,26.2 50.6,27.5 Q42.9,27.5 42.9,27.2 Q41.7,26.5 40.2,25.7 Q40.2,17.5 40.5,17.5 Q41.7,15.8 42.6,14.5Z M-6.2,28.1 Q-1.3,28.1 -1.3,28.7 Q0.1,30.0 1.3,30.8 Q1.3,39.6 0.3,39.6 Q-0.7,41.0 -1.9,41.8 Q-6.4,41.8 -6.4,41.1 Q-7.1,40.2 -7.8,38.6 Q-7.8,30.9 -8.7,30.9 Q-7.7,29.3 -6.2,28.1Z M50.0,29.1 Q54.8,29.1 54.8,28.4 Q55.5,30.2 56.8,31.3 Q56.8,38.7 57.5,38.7 Q56.4,40.3 55.2,42.0 Q50.0,42.0 50.0,41.5 Q48.9,40.4 47.4,39.2 Q47.4,31.0 47.8,31.0 Q48.9,30.2 50.0,29.1Z M4.3,29.3 Q11.1,29.3 11.1,28.3 Q11.6,29.1 12.7,30.3 Q12.7,39.6 12.6,39.6 Q11.7,40.6 11.1,41.3 Q4.2,41.3 4.2,40.9 Q3.2,40.2 2.4,39.7 Q2.4,31.2 1.7,31.2 Q3.1,30.0 4.3,29.3Z M15.8,28.7 Q19.7,28.7 19.7,28.5 Q21.0,30.0 21.9,30.9 Q21.9,38.7 21.5,38.7 Q20.6,40.0 20.0,41.5 Q16.2,41.5 16.2,41.8 Q15.5,40.5 14.2,39.6 Q14.2,31.2 13.6,31.2 Q15.1,30.2 15.8,28.7Z M24.9,29.1 Q32.1,29.1 32.1,29.1 Q33.1,29.7 33.9,30.7 Q33.9,38.5 34.7,38.5 Q32.9,39.8 31.8,41.6 Q26.1,41.6 26.1,42.0 Q24.1,40.6 22.7,39.2 Q22.7,30.9 23.6,30.9 Q24.3,30.0 24.9,29.1Z M38.6,29.2 Q43.7,29.2 43.7,28.0 Q45.4,29.6 47.1,30.8 Q47.1,38.9 46.9,38.9 Q45.5,39.9 44.3,41.4 Q37.8,41.4 37.8,41.5 Q36.2,40.5 35.0,39.4 Q35.0,30.4 36.2,30.4 Q37.0,30.1 38.6,29.2Z M-4.7,42.3 Q0.9,42.3 0.9,43.0 Q1.9,43.8 2.9,45.3 Q2.9,53.7 2.4,53.7 Q1.6,54.8 0.9,55.6 Q-4.8,55.6 -4.8,55.7 Q-6.1,54.4 -7.5,53.5 Q-7.5,44.6 -8.0,44.6 Q-6.1,43.6 -4.7,42.3Z M50.9,42.7 Q56.2,42.7 56.2,43.3 Q57.2,44.1 58.8,45.1 Q58.8,53.8 58.9,53.8 Q57.6,54.7 55.7,55.5 Q51.2,55.5 51.2,55.0 Q49.8,54.1 48.5,52.5 Q48.5,44.7 48.2,44.7 Q49.6,44.0 50.9,42.7Z M5.5,42.8 Q10.7,42.8 10.7,42.0 Q11.8,43.3 13.2,44.4 Q13.2,52.7 12.5,52.7 Q11.5,53.9 10.3,55.5 Q5.4,55.5 5.4,56.0 Q4.7,54.4 3.7,53.2 Q3.7,44.7 4.0,44.7 Q4.4,43.5 5.5,42.8Z M16.6,43.0 Q20.8,43.0 20.8,43.3 Q22.7,43.9 24.2,44.3 Q24.2,53.1 24.2,53.1 Q22.5,54.6 21.4,56.0 Q15.7,56.0 15.7,55.4 Q15.1,54.2 14.5,53.5 Q14.5,45.5 13.8,45.5 Q14.9,44.3 16.6,43.0Z M26.8,42.8 Q31.9,42.8 31.9,43.0 Q33.1,44.4 34.2,45.5 Q34.2,53.5 34.8,53.5 Q33.3,54.3 31.6,54.8 Q27.7,54.8 27.7,55.7 Q26.2,54.2 25.1,53.0 Q25.1,45.1 24.6,45.1 Q26.0,44.2 26.8,42.8Z M37.6,42.8 Q44.6,42.8 44.6,42.7 Q45.4,43.7 46.7,44.3 Q46.7,53.2 47.6,53.2 Q46.5,54.4 45.3,55.2 Q37.6,55.2 37.6,54.9 Q36.2,54.2 35.2,53.5 Q35.2,44.3 35.9,44.3 Q36.6,43.8 37.6,42.8Z" fill="none" stroke="#6b4423" stroke-width=".5" stroke-linejoin="round" opacity=".5"/>
        <circle cx="35.8" cy="5.0" r=".45" fill="#6b4423" opacity=".3"/><circle cx="5.3" cy="17.8" r=".45" fill="#6b4423" opacity=".3"/><circle cx="19.3" cy="17.8" r=".45" fill="#6b4423" opacity=".3"/><circle cx="-2.9" cy="35.9" r=".45" fill="#6b4423" opacity=".3"/><circle cx="7.5" cy="33.3" r=".45" fill="#6b4423" opacity=".3"/><circle cx="18.4" cy="33.4" r=".45" fill="#6b4423" opacity=".3"/><circle cx="27.3" cy="37.3" r=".45" fill="#6b4423" opacity=".3"/><circle cx="8.9" cy="48.3" r=".45" fill="#6b4423" opacity=".3"/><circle cx="19.4" cy="48.7" r=".45" fill="#6b4423" opacity=".3"/><circle cx="28.1" cy="47.5" r=".45" fill="#6b4423" opacity=".3"/></pattern>
      ${WOODV}
      <pattern id="carpet" width="9" height="9" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="2" r=".55" fill="#6b4423" opacity=".32"/><circle cx="6" cy="1" r=".45" fill="#6b4423" opacity=".25"/>
        <circle cx="4" cy="5" r=".5" fill="#6b4423" opacity=".3"/><circle cx="8" cy="6.5" r=".45" fill="#6b4423" opacity=".25"/>
        <circle cx="2" cy="7.8" r=".4" fill="#6b4423" opacity=".22"/></pattern>
      <pattern id="stone" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="6" r=".7" fill="#6b4423" opacity=".35"/><circle cx="15" cy="17" r=".6" fill="#6b4423" opacity=".35"/><circle cx="19" cy="5" r=".5" fill="#6b4423" opacity=".3"/><circle cx="8" cy="19" r=".5" fill="#6b4423" opacity=".3"/></pattern>
      <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.6"/></filter>
      <pattern id="wallhatch" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="3.2" height="3.2" fill="#d8bb85"/><line x1="0" y1="0" x2="0" y2="3.2" stroke="#3b2412" stroke-width=".9" opacity=".75"/></pattern>
      <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#6b4423" stroke-width=".6" opacity=".3"/></pattern>`;

    this._gFloors = el("g", {}, svg);
    this._gShade = el("g", {}, svg);   // soft shading where floor meets wall
    this._gFurn = el("g", {}, svg);
    this._gShadow = el("g", {}, svg);  // walls cast a shadow down-right
    // Blender-rendered wall shading (assets/walls.py) replaces the stacked-stroke shadows once it has loaded
    const wallsUrl = this._config?.walls ?? window.MM_WALLS ?? "/local/marauders/walls.png?v=1";
    if (wallsUrl) {
      const bake = el("image", { x: 20, y: 10, width: 880, height: 835, preserveAspectRatio: "none", class: "w3d bake", "data-room": "laundry", opacity: 1 }, svg);
      const im = new Image(); im.onload = () => { bake.setAttribute("href", wallsUrl); this._gShade.style.display = this._gShadow.style.display = "none"; }; im.src = wallsUrl;
    }
    // Blender-rendered house (assets/house3d.py): 3D walls, furniture and furnishings in ink. Once loaded it wipes in
    // over the drawn plan after the outline inks, and the drawn walls/furniture step aside. Doors, labels and everything live stay.
    const houseUrl = this._config?.house ?? window.MM_HOUSE ?? "/local/marauders/house.webp?v=11";
    this._house = null;
    if (houseUrl) {
      const m = el("mask", { id: "housewipe", maskUnits: "userSpaceOnUse", x: 20, y: 10, width: 880, height: 835 }, defs);
      m.innerHTML = `<linearGradient id="hwg" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
        <rect class="hwr" x="20" y="10" width="1040" height="835" fill="url(#hwg)" style="transform-box:view-box;transform-origin:20px 0"/>`;
      const hi = el("image", { x: 20, y: 10, width: 880, height: 835, preserveAspectRatio: "none", class: "bake house", mask: "url(#housewipe)" }, svg);
      hi.style.display = "none";
      const im = new Image(); im.onload = () => {
        hi.setAttribute("href", houseUrl); hi.style.display = "";
        this._house = hi;
        svg.querySelectorAll(".bake:not(.house)").forEach(b => b.style.display = "none");
        this._gShade.style.display = this._gShadow.style.display = "none";
        // arrived while the map was already inking (or done): sweep it in from here
        if (this._anims?.length) this._houseIn(this._anims, 0); else this._houseSettled();
      }; im.src = houseUrl;
    }
    this._gWalls = el("g", {}, svg);
    this._gCaps = el("g", {}, svg);  // hatched wall tops go over every outline
    const gDoors = this._gDoors = el("g", {}, svg);
    this._gLabels = el("g", {}, svg);
    // the moving parts get their own SVG layer on top (see svg.over in the styles)
    const over = this.shadowRoot.querySelector("svg.over");
    el("defs", {}, over).innerHTML = defs.querySelector("#halo").outerHTML.replace('id="halo"', 'id="halo2"');
    this._gLeaves = el("g", {}, over);
    this._gHalo = el("g", {}, over);
    this._gIcons = el("g", {}, over);
    this._doorLbls = el("g", {}, over);
    this._gPrints = el("g", {}, over);
    this._gTags = el("g", {}, over);
    this._temps = {}; this._notes = {};

    const order = ["kitchen","living","master_bed","master_bath","closet_w","closet_e","pantry","back_hall","laundry","garage","foyer","hallway","guest_bath","office","jordan","riley","porch","patio","front_yard","driveway"];
    this._roomOrder = order;
    for (const rid of order) {
      const r = ROOMS[rid];
      const pts = r.poly.map(p => p.join(",")).join(" ");
      el("polygon", { points: pts, fill: r.outdoor ? "url(#hatch)" : `url(#${r.floor})`, class: "floorfill", "data-room": rid }, this._gFloors);
      const wd = wobble(r.poly, true, r.outdoor ? .6 : 1.1);
      const wall = el("path", { d: wd, class: "wall", "data-room": rid,
        "stroke-width": r.outdoor ? 1.2 : 7.5, "stroke-dasharray": r.outdoor ? "6 5" : "" }, this._gWalls);
      wall._len = perimeter(r.poly);
      if (!r.outdoor) {
        // thick walls: a hatched cut face on top, a cast shadow, and shading on the floor inside
        const cp = el("clipPath", { id: `cl-${rid}` }, defs);
        el("polygon", { points: pts }, cp);
        // soft edges come from stacked translucent strokes rather than a blur filter (much cheaper to animate)
        const sh = el("g", { class: "w3d", "data-room": rid, "clip-path": `url(#cl-${rid})`, opacity: 1 }, this._gShade);
        for (const [w, o] of [[26, .05], [18, .06], [11, .07]]) el("polygon", { points: pts, fill: "none", stroke: "#2a1606", "stroke-width": w, opacity: o }, sh);
        const cs = el("g", { class: "w3d", "data-room": rid, transform: "translate(3,4)", opacity: 1 }, this._gShadow);
        for (const [w, o] of [[14, .08], [10, .1], [7, .14]]) el("path", { d: wd, fill: "none", stroke: "#2a1606", "stroke-width": w, opacity: o, "stroke-linejoin": "round" }, cs);
        el("path", { d: wd, class: "w3d wallcap", "data-room": rid, fill: "none", stroke: "url(#wallhatch)", "stroke-width": 4.3,
          "stroke-linejoin": "miter" }, this._gCaps);
        // clockwise on screen puts the lettering on the wall's outer half
        const area = r.poly.reduce((a, p, i) => { const q = r.poly[(i + 1) % r.poly.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
        const cw = area > 0 ? r.poly : [...r.poly].reverse();
        el("path", { id: `wt-${rid}`, d: wobble(cw, true, 1.1) }, defs);
        let words = "", k = [...rid].reduce((a, c) => a + c.charCodeAt(0), 0);
        while (words.length * 1.75 < perimeter(r.poly)) words += WALL_LATIN[k++ % WALL_LATIN.length] + " · ";
        const tx = el("text", { class: "w3d walltext", "data-room": rid, opacity: .8 }, this._gCaps);
        el("textPath", { href: `#wt-${rid}` }, tx).textContent = words;
      }
      const hit = el("g", { class: "room" }, this._gFloors);
      el("polygon", { points: pts, class: "hit" }, hit);
      hit.addEventListener("click", () => this._tapRoom(rid));
      const g = el("g", { class: (r.small ? "lbl small" : "lbl") + (r.narrow ? " narrow" : ""), "data-room": rid, transform: `translate(${r.label[0]},${r.label[1]})${r.small && !r.flat ? " rotate(-90)" : ""}` }, this._gLabels);
      const w = (r.lines ? Math.max(...r.lines.map(t => t.length)) : r.name.length) * 9.4 + 16; // rough until the font is measured in _fitLabels()
      g._tails = el("path", { class: "rib" }, g);
      g._band = el("rect", { class: "rib", y: r.lines ? -16 : -10, height: r.lines ? 31 : 19 }, g);
      g._txt = el("text", { class: "rname", y: r.lines ? -2 : 4.5 }, g);
      if (r.lines) { g._tall = true; g._lines = r.lines.map((t, i) => { const s = el("tspan", { x: 0, dy: i ? 11.5 : 0 }, g._txt); s.textContent = t.toUpperCase(); return s; }); }
      else g._txt.textContent = r.name.toUpperCase();
      g._rid = rid;
      this._sizeRibbon(g, w);
      if (r.temp) this._temps[rid] = el("text", { class: "temp", y: 20 }, g);
      if (r.music) {
        const n = el("g", { class: "mnote", transform: `translate(${r.label[0] + w/2 + 16},${r.label[1] - 14})`, style: "display:none" }, this._gIcons);
        g._note = n;
        el("circle", { r: 13, fill: "transparent" }, n);
        n.addEventListener("click", (e) => { e.stopPropagation(); const p = r.music.find(x => this._hass?.states[x]?.state === "playing") || r.music[0]; this._speakerPop(p, `Music · ${r.name}`); });
        const inner = el("g", { class: "note" }, n);
        inner.innerHTML = `<path d="M-3,6 V-8 L7,-10 V4" fill="none" stroke="#3b2412" stroke-width="1.6"/><ellipse cx="-5" cy="6" rx="3.2" ry="2.4" fill="#3b2412"/><ellipse cx="5" cy="4" rx="3.2" ry="2.4" fill="#3b2412"/>`;
        this._notes[rid] = n;
      }
    }
    this._gFurn.innerHTML = `<g class="furnset">${FURNITURE}</g>`;
    roughen(this._gFurn, .55);
    this._gFurn.querySelectorAll("path").forEach(n => n.setAttribute("class", "sk"));
    this._leaves = [];
    for (const [a, b, x, y, swing, wid, ang, kind] of DOORS) {
      if (ROOMS[a].outdoor && ROOMS[b].outdoor) continue;
      const v = ang == null && this._wallIsVertical(x, y), h = (wid || 26) / 2;
      const gD = ang == null ? gDoors : el("g", { transform: `rotate(${ang},${x},${y})` }, gDoors);
      const gL = ang == null ? this._gFurn : el("g", { transform: `rotate(${ang},${x},${y})` }, this._gFurn);
      if (kind === "open") {   // no wall here at all: just the threshold strip where the floors meet
        el("line", { x1: x - h, y1: y, x2: x + h, y2: y, class: "thresh" }, gD);
        continue;
      }
      el("rect", v ? { x: x - 8, y: y - h, width: 16, height: 2 * h, fill: "#ead6a8" } : { x: x - h, y: y - 8, width: 2 * h, height: 16, fill: "#ead6a8" }, gD);
      // door jambs: the cut ends of the wall on either side of the opening
      for (const k of [-h, h]) if (ang != null || Math.hypot((v ? x : x + k) - 219, (v ? y + k : y) - 192) > 3) el("line", v ? { x1: x - 4.5, y1: y + k, x2: x + 4.5, y2: y + k } : { x1: x + k, y1: y - 4.5, x2: x + k, y2: y + 4.5 },
        gD).setAttribute("style", "stroke:#3b2412;stroke-width:1.6");
      if (swing) {
        const s = swing === 2 ? -1 : 1, sf = s > 0 ? 0 : 1;
        const eid = DOOR_SENSORS[`${a}>${b}`];
        const L = 2 * h - 2;                                                   // leaf spans the doorway, jamb to jamb
        const hx = v ? x : x - h * s, hy = v ? y + h * s : y;               // hinge
        const tx = v ? x + L : hx, ty = v ? hy : y + L;                       // tip of the leaf when wide open
        // a sensored door keeps only its faint swing arc in ink; the leaf itself lives on the moving layer
        const d = eid ? `M${tx},${ty} A${L},${L} 0 0,${sf} ${v ? x : x + (h - 2) * s},${v ? y - (h - 2) * s : y}`
          : v ? `M${x},${y + h * s} h${L} A${L},${L} 0 0,${sf} ${x},${y - (h - 2) * s}` : `M${x - h * s},${y} v${L} A${L},${L} 0 0,${sf} ${x + (h - 2) * s},${y}`;
        const leaf = el("path", { d, class: "sk", "stroke-width": .8, opacity: eid ? .45 : .8, ...(eid ? { "stroke-dasharray": "2 3" } : {}) }, gL);
        leaf._len = 70;
        if (eid) {
          const outer = el("g", { transform: (ang == null ? "" : `rotate(${ang},${x},${y}) `) + `translate(${hx},${hy})` }, this._gLeaves);
          const g = el("g", { class: "leaf unk" }, outer);
          el("line", v ? { x1: 0, y1: 0, x2: L, y2: 0 } : { x1: 0, y1: 0, x2: 0, y2: L }, g);
          const shut = -90 * s;                                                  // rotation that lays the leaf across the opening
          g.style.transform = `rotate(${shut}deg)`;
          this._leaves.push({ eid, g, shut, st: null });
        }
      }
    }
    // the overhead garage door, driven by the opener: shut it lies across the opening; open it rides up overhead, in red
    {
      const [, , x, y, , wid] = DOORS.find(d => d[0] === "garage" && d[1] === "driveway"), h = wid / 2;
      const g = el("g", { class: "gdoor unk" }, this._gLeaves);
      const up = el("g", { class: "up" }, g);
      el("rect", { x: x - 54, y: y - h + 1, width: 54, height: wid - 2, class: "over" }, up);
      for (let k = 1; k < 5; k++) el("line", { x1: x - 54 + k * 10.8, y1: y - h + 1, x2: x - 54 + k * 10.8, y2: y + h - 1, class: "seam" }, up);
      const dn = el("g", { class: "down" }, g);
      el("rect", { x: x - 3, y: y - h + 1, width: 6, height: wid - 2, class: "panel" }, dn);
      for (let k = 1; k < 6; k++) el("line", { x1: x - 3, y1: y - h + k * wid / 6, x2: x + 3, y2: y - h + k * wid / 6, class: "seam" }, dn);
      g.addEventListener("click", (e) => { e.stopPropagation(); this._more(EXTRAS.garageDoor); });
      this._gdoor = g;
    }
    this._wins = WINDOWS.map(([eid, x1, y1, x2, y2, nx, ny]) => {
      const g = el("g", { class: "win unk" }, this._gLeaves);
      const o = 4;                                                     // sash sits just outside the glass line
      el("path", { class: "sash", d: `M${x1 + nx * o},${y1 + ny * o} L${x2 + nx * o},${y2 + ny * o}` }, g);
      // two little breaths of air drifting out of the open window
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, tx = -ny, ty = nx;  // tangent along the wall
      for (const k of [-1, 1]) {
        const bx = mx + tx * k * 6 + nx * 9, by = my + ty * k * 6 + ny * 9;
        el("path", { class: "air", d: `M${bx},${by} q${nx * 5 + tx * 3},${ny * 5 + ty * 3} ${nx * 10},${ny * 10} t${nx * 10},${ny * 10}` }, g);
      }
      return { eid, g, st: null };
    });
    this._candles = CANDLES.map(([eid, x, y, kind]) => {
      const halo = el("circle", { cx: x, cy: y - 6, r: 34, fill: "url(#halo2)", class: "halo", opacity: 0 }, this._gHalo);
      const g = el("g", { class: "candle", transform: `translate(${x},${y})` }, this._gIcons);
      if (kind === "tree") {
        g.innerHTML = `<circle r="14" fill="transparent"/><g class="flame"><circle cx="-4" cy="2" r="1.6" fill="#f2b233"/><circle cx="3" cy="-3" r="1.6" fill="#e5532d"/><circle cx="0" cy="8" r="1.6" fill="#f2b233"/><circle cx="6" cy="8" r="1.4" fill="#5aa0d8"/><path d="M0,-17 l1.5,3 3,.3 -2.3,2 .7,3 -2.9,-1.6 -2.9,1.6 .7,-3 -2.3,-2 3,-.3z" fill="#f2b233"/></g>`;
      } else {
        g.innerHTML = `<circle r="13" cy="-2" fill="transparent"/><ellipse cx="0" cy="8" rx="6.5" ry="2.3" fill="#f1e2bd" stroke="#3b2412" stroke-width=".9" class="body"/>
          <rect x="-2.6" y="-3" width="5.2" height="11" fill="#f8f0da" stroke="#3b2412" stroke-width=".9" class="body"/>
          <line x1="0" y1="-3" x2="0" y2="-5.5" stroke="#3b2412" stroke-width=".8"/>
          <path class="flame" d="M0,-14 C3,-10 2.6,-6.6 0,-5.4 C-2.6,-6.6 -3,-10 0,-14Z" fill="#f2b233" stroke="#b06a12" stroke-width=".5"/>`;
      }
      let lp, held = false;
      g.addEventListener("pointerdown", () => { held = false; clearTimeout(lp); lp = setTimeout(() => { held = true; this._lightPop(eid); }, 550); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(ev => g.addEventListener(ev, () => clearTimeout(lp)));
      g.addEventListener("click", (e) => { e.stopPropagation(); if (held) { held = false; return; } this._toggle(eid); });
      g.addEventListener("contextmenu", (e) => { e.preventDefault(); this._lightPop(eid); });
      return { eid, g, halo };
    });
    this._eyes = EYES.map(([cam, sensor, x, y]) => {
      const g = el("g", { class: "eye", transform: `translate(${x},${y})` }, this._gIcons);
      const lid = el("g", { class: "lid-g" }, g);
      el("path", { class: "lid", d: "M-11,0 Q0,-9 11,0 Q0,9 -11,0Z" }, lid);
      const pupil = el("circle", { class: "pupil", r: 3.4 }, lid);
      g.addEventListener("click", (e) => { e.stopPropagation(); this._camPop(cam); });
      return { cam, sensor, g, pupil };
    });
    this._tvs = TVS.map(tv => {
      const g = el("g", { class: "tv", transform: `translate(${tv.x},${tv.y})` }, this._gIcons);
      g.innerHTML = `<circle r="15" fill="transparent"/><circle class="glowscr" r="16" fill="url(#halo2)"/><rect class="scr" x="-9" y="-7" width="18" height="12" rx="1.5" stroke="#3b2412" stroke-width="1"/><line x1="-4" y1="7.5" x2="4" y2="7.5" stroke="#3b2412" stroke-width="1.2"/>`;
      g.addEventListener("click", (e) => { e.stopPropagation(); this._tvPop(tv); });
      return { tv, g };
    });
    this._hearth = el("g", { class: "hearth", transform: `translate(${EXTRAS.hearth[0]},${EXTRAS.hearth[1]})` }, this._gIcons);
    const flame = (u, h, d) => `<g transform="translate(${(u * .707).toFixed(1)},${(u * .707).toFixed(1)}) rotate(-24)"><g class="fl" style="animation-delay:${d}s">
      <path d="M0,0 C-4.5,-2 -4,-${h * .55} 0,-${h} C1,-${h * .6} 4.5,-${h * .4} 3.5,-1 C2.5,.6 -2,.8 0,0Z" fill="#e0731f" stroke="#8a2e0a" stroke-width=".6"/>
      <path d="M.3,-.5 C-2,-1.5 -1.6,-${h * .4} .4,-${h * .62} C1.2,-${h * .38} 2.6,-${h * .25} 1.8,-.9Z" fill="#ffd56a"/></g></g>`;
    this._hearth.innerHTML = `<defs><radialGradient id="hearthglow"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset=".55" stop-color="#f28c28" stop-opacity=".25"/><stop offset="1" stop-color="#f28c28" stop-opacity="0"/></radialGradient></defs>
      <circle r="16" fill="transparent"/><circle class="hglow" r="26" cy="-3" fill="url(#hearthglow)"/>
      <g class="embers"><circle cx="-5" cy="-4" r="1.3"/><circle cx="0" cy="0" r="1.6"/><circle cx="5" cy="4" r="1.2"/></g>
      <g class="fire">${flame(-7, 9, 0)}${flame(0, 13, .17)}${flame(7, 10, .31)}</g>`;
    this._hearth.addEventListener("click", (e) => { e.stopPropagation(); this._more(EXTRAS.heat.find(h => this._hass?.states[h]) || EXTRAS.heat[0]); });
    this._brooms = EXTRAS.brooms.map((b, i) => {
      const g = el("g", { class: "broom home", transform: `translate(${b.x},${b.y})` }, this._gIcons);
      g.innerHTML = `<ellipse class="bshadow" cx="6" cy="11" rx="62" ry="4.5" fill="#3b2412" opacity=".16"/>
        <g class="fly" style="animation-delay:${-i * 1.3}s"><g transform="rotate(${b.tilt})">
          <path d="M-74,0 C-40,-2.2 0,-2.6 42,-.6" fill="none" stroke="#3b2412" stroke-width="4.6" stroke-linecap="round"/>
          <path d="M-74,0 C-40,-2.2 0,-2.6 42,-.6" fill="none" stroke="#9a6a32" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M-70,-.9 C-40,-2.6 -6,-2.9 36,-1.6" fill="none" stroke="#e8c48a" stroke-width=".7" opacity=".8"/>
          <path d="M-76,-.4 c-3,-1 -5,1 -3.5,3 c1.5,2 4,1 3.6,-1" fill="none" stroke="#3b2412" stroke-width="1"/>
          <path d="M44,-3.6 C58,-9 70,-12.5 86,-12 L82,-5.5 L88,-1 L82,3.5 L87,11 C71,12 58,8.6 44,3.4 Z" fill="#d6a85a" stroke="#3b2412" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M48,-2 L84,-9 M49,0 L85,-3.5 M49,1.6 L85,3 M48,3 L83,8.5 M52,-3.4 L72,-9.5 M52,3.2 L72,8.8" stroke="#8a5a1a" stroke-width=".6" fill="none"/>
          <rect x="39" y="-4.6" width="3.2" height="9.2" rx="1" fill="#7a2414" stroke="#3b2412" stroke-width=".7"/>
          <rect x="44" y="-4.2" width="2.4" height="8.4" rx="1" fill="#7a2414" stroke="#3b2412" stroke-width=".6"/>
        </g></g>
        <text class="bname" x="6" y="${b.tilt > 0 ? 23 : 21}" text-anchor="middle">${b.name}</text>`;
      g.addEventListener("click", (e) => { e.stopPropagation(); this._more(b.sensor || "camera.garage_fluent"); });
      return { b, g, name: g.querySelector(".bname") };
    });
    this._rocky = el("g", { class: "rocky", style: "display:none" }, this._gIcons);
    const bot = el("g", { class: "bot" }, this._rocky);
    bot.innerHTML = `<circle r="9" fill="#f6ecd2" stroke="#3b2412" stroke-width="1.4"/><path d="M-6,-5 A8,8 0 0 1 6,-5" fill="none" stroke="#3b2412" stroke-width="2"/><circle r="2.2" fill="#3b2412"/><text y="21" text-anchor="middle" font-size="10" font-style="italic" fill="#3b2412">Rocky</text>`;
    this._rocky.addEventListener("click", () => this._more(EXTRAS.rocky));
    const c = el("g", { transform: "translate(820,95)" }, svg);
    const ci = el("g", {}, c);
    ci.innerHTML = `<circle r="30" fill="none" stroke="#3b2412" stroke-width="1"/><circle r="24" fill="none" stroke="#3b2412" stroke-width=".6"/>
      <path d="M0,-40 L7,0 L0,40 L-7,0 Z" fill="#3b2412" opacity=".85"/><path d="M-40,0 L0,6 L40,0 L0,-6 Z" fill="#f1e2bd" stroke="#3b2412"/>
      <text y="-44" text-anchor="middle" font-size="13" fill="#3b2412" font-family="IM Fell English SC, serif">N</text>`;
    this._compass = ci;
  }

  _buildSpells(box) {
    for (const sp of SPELLS) {
      const b = document.createElement("button");
      b.className = "spell";
      b.innerHTML = `<svg viewBox="-9 -9 18 18" width="20" height="20"><path d="${STAR}" fill="#c99a2e" stroke="#3b2412" stroke-width=".8"/></svg>
        <span><span class="n">${sp.name}</span><span class="s">${sp.note}</span></span><span class="c">cast</span>`;
      let armT;
      b.addEventListener("click", () => {
        const c = b.querySelector(".c");
        if (!b.classList.contains("armed")) {
          b.classList.add("armed"); c.textContent = "again!";
          clearTimeout(armT); armT = setTimeout(() => { b.classList.remove("armed"); c.textContent = "cast"; }, 3000);
          return;
        }
        clearTimeout(armT); b.classList.remove("armed");
        const [domain] = sp.entity.split(".");
        this._hass?.callService(domain, "turn_on", { entity_id: sp.entity });
        b.classList.remove("cast"); void b.offsetWidth; b.classList.add("cast");
        c.textContent = "cast!"; this._sparkle(14); this._spellBanner(sp.name);
        setTimeout(() => (c.textContent = "cast"), 2500);
      });
      box.appendChild(b);
    }
  }

  // Golden motes drifting over the parchment
  _sparkle(n) {
    const box = this.shadowRoot.querySelector(".motes");
    for (let i = 0; i < n; i++) {
      const m = document.createElement("i");
      m.style.left = (Math.random() * 100) + "%"; m.style.top = (20 + Math.random() * 80) + "%";
      const dx = (Math.random() - .5) * 60, dy = -40 - Math.random() * 90, d = 2200 + Math.random() * 2600;
      box.appendChild(m);
      m.animate([{ opacity: 0, transform: "translate(0,0) scale(.6)" }, { opacity: .95, offset: .25 }, { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(1)` }],
        { duration: d, delay: Math.random() * 1800, easing: "ease-out", fill: "both" }).onfinish = () => m.remove();
    }
  }

  // Opening ceremony: the paper unfolds, then the house inks itself in —
  // walls stroke on room by room, floors wash in, furniture sketches,
  // ribbons unfurl, the compass spins, and finally the candles light.
  // the rendered house sweeps in from true north (map-left) once the plan has inked, and the drawn plan fades under it
  _houseIn(list, at) {
    const dur = 2200, r = this._svg.querySelector("#housewipe .hwr"), fs = this._gFurn.querySelector(".furnset");
    const A = (n, kf, o) => list.push(n.animate(kf, { fill: "both", easing: "ease-in-out", ...o }));
    A(r, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: dur, delay: at, easing: "cubic-bezier(.4,0,.3,1)" });
    [this._gWalls, this._gCaps, fs].forEach(g => g && A(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: at + dur * .55 }));
  }
  _houseSettled() {
    const fs = this._gFurn.querySelector(".furnset");
    [this._gWalls, this._gCaps, fs].forEach(g => g && (g.style.opacity = 0));
  }
  _draw() {
    if (!this._svg) return;
    (this._anims || []).forEach(a => a.cancel());
    this._anims = [];
    const A = (n, kf, o) => { const a = n.animate(kf, { fill: "both", easing: "ease-in-out", ...o }); this._anims.push(a); };
    const idx = (rid) => this._roomOrder.indexOf(rid);
    this._unfold();
    setTimeout(() => this._sparkle(22), 500);
    this._gWalls.querySelectorAll(".wall").forEach(w => {
      const L = w._len || 1000, i = idx(w.dataset.room);
      if (ROOMS[w.dataset.room].outdoor) A(w, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: D0 + 300 + i * 140 });
      else A(w, [{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 1400, delay: D0 + i * 140 });
    });
    A(this._gDoors, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: D0 + 1600 });
    // once a room's outline is inked, the walls gain their depth
    this._svg.querySelectorAll(".w3d").forEach(n => A(n, [{ opacity: 0 }, { opacity: n.getAttribute("opacity") || 1 }], { duration: 900, delay: D0 + 1100 + idx(n.dataset.room) * 140 }));
    this._gFloors.querySelectorAll(".floorfill").forEach(f => A(f, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: D0 + 700 + idx(f.dataset.room) * 140 }));
    const sk = [...this._gFurn.querySelectorAll(".sk")];
    sk.forEach((n, i) => {
      let L = n._len; if (!L) { try { L = n.getTotalLength(); } catch { L = 300; } }
      L = Math.max(L || 300, 10);
      A(n, [{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 700, delay: D0 + 1500 + i * 22 });
    });
    this._gLabels.querySelectorAll(".lbl").forEach(l => {
      const base = l.getAttribute("transform").replace("rotate(-90)", "rotate(-90deg)");
      A(l, [{ opacity: 0, transform: base.replace("translate(", "translate(").replace(/\)$/, ") scale(.1,1)").replace(/(\d+),(\d+)/, "$1px,$2px") },
            { opacity: 1, transform: base.replace(/(\d+),(\d+)/, "$1px,$2px") + " scale(1,1)" }],
        { duration: 600, delay: D0 + 2300 + idx(l.dataset.room) * 70, easing: "cubic-bezier(.2,1.4,.5,1)" });
    });
    const late = Math.max(D0 + 1500 + sk.length * 22 + 300, D0 + 3200);
    if (this._house) this._houseIn(this._anims, D0 + 2600);
    [this._gIcons, this._gHalo, this._doorLbls, this._gTags, this._gLeaves].forEach(g => A(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: late }));
    // true north is toward the kitchen (map-left): the needle swings counter-clockwise and settles pointing there
    A(this._compass, [{ opacity: 0, transform: "rotate(130deg) scale(.6)" }, { opacity: 1, transform: "rotate(-90deg) scale(1)" }], { duration: 2000, delay: D0 + 400, easing: "cubic-bezier(.2,.8,.3,1)" });
    const tb = this._side.querySelector(".titlebox");
    A(tb, [{ borderColor: "transparent", outlineColor: "transparent" }, { borderColor: "#3b2412", outlineColor: "#3b2412" }], { duration: 900, delay: D0 });
    const head = [...tb.children], rest = [...this._side.querySelectorAll("h3, .spell, .key > span, .fold")];
    head.forEach((p, i) => A(p, [{ clipPath: "inset(-6px 100% -6px 0)" }, { clipPath: "inset(-6px 0 -6px 0)" }], { duration: i === 1 ? 1400 : 800, delay: D0 + 200 + i * 500, easing: "linear" }));
    rest.forEach((p, i) => A(p, [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: D0 + 1800 + i * 110, easing: "ease-out" }));
    // ink goes down black, then the parchment warms it to sepia
    // (the old black-ink-to-sepia fade ran a filter over the whole map every frame; dropped for smoothness)
    // a golden set of footprints walks in from the front yard while it inks
    const walk = route("front_yard", "kitchen");
    this._ghostT && clearTimeout(this._ghostT);
    this._ghostT = setTimeout(() => this._prints(stepsAlong(walk.pts), null, "gold"), D0 + 1400);
    setTimeout(() => this._sparkle(10), late);
    cancelAnimationFrame(this._pace);
    let n = 0, t1 = 0;
    const pace = (now) => {
      if (!t1) t1 = now;
      n++;
      if (now - t1 < 900) { this._pace = requestAnimationFrame(pace); return; }
      if ((now - t1) / n > 30) this._anims.forEach(a => { if (a.playState !== "finished") a.playbackRate = 3; }); // under ~33fps
    };
    clearTimeout(this._paceT); this._paceT = setTimeout(() => (this._pace = requestAnimationFrame(pace)), D0 + 200);
  }

  // Folded shut until someone swears: drag left to right across the cover and the oath writes itself in ink.
  // Let go early and the ink draws back; finish it and the map unfolds and inks as usual.
  _wireSwear(sw) {
    if (!sw) return;
    this._swearBox = sw;
    const track = sw.querySelector(".track");
    let drag = null;
    const finish = () => {
      if (sw.classList.contains("done")) return;
      drag = null; sw.classList.remove("going"); sw.classList.add("back", "done"); this._setSwear(1);
      const burst = sw.querySelector(".burst"); burst.innerHTML = "";
      for (let i = 0; i < 18; i++) {
        const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 60, m = document.createElement("i");
        m.style.setProperty("--dx", `${Math.cos(a) * d}px`); m.style.setProperty("--dy", `${Math.sin(a) * d - 20}px`); m.style.animationDelay = `${Math.random() * .25}s`;
        burst.appendChild(m);
      }
      setTimeout(() => this._draw(), 700);
      setTimeout(() => { if (sw.classList.contains("done")) sw.style.display = "none"; }, 2000);
    };
    sw.addEventListener("pointerdown", (e) => {
      if (sw.classList.contains("done")) return;
      try { sw.setPointerCapture(e.pointerId); } catch {}
      drag = { x0: e.clientX, p0: this._swearP || 0, w: track.getBoundingClientRect().width || 1 };
      sw.classList.remove("back"); sw.classList.add("going");
    });
    sw.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const p = Math.max(0, Math.min(1, drag.p0 + (e.clientX - drag.x0) / drag.w));
      this._setSwear(p);
      if (p >= 1) finish();
    });
    const end = () => {
      if (!drag) return;
      drag = null;
      if ((this._swearP || 0) >= .9) return finish();
      sw.classList.add("back"); sw.classList.remove("going"); this._setSwear(0);
    };
    sw.addEventListener("pointerup", end); sw.addEventListener("pointercancel", end);
    sw.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); finish(); } });
  }
  // Phones: pinch to zoom the map, drag to look around, double-tap to zoom in or back out. A drag never counts as a tap.
  _wireZoom(box, main) {
    if (!box) return;
    let s = 1, tx = 0, ty = 0, g = null, moved = false, lastTap = 0;
    const W = () => box.offsetWidth, H = () => box.offsetHeight;
    const apply = () => {
      s = Math.max(1, Math.min(4, s));
      tx = Math.min(0, Math.max(W() - W() * s, tx)); ty = Math.min(0, Math.max(H() - H() * s, ty));
      if (s <= 1.01) { s = 1; tx = ty = 0; }
      box.style.transform = s === 1 ? "" : `translate(${tx}px,${ty}px) scale(${s})`;
      box.classList.toggle("zoomed", s > 1); main.classList.toggle("zoomed", s > 1);
    };
    const local = (t) => { const r = box.parentNode.getBoundingClientRect(); return [t.clientX - r.left, t.clientY - r.top]; };
    const zoomAt = (ns, [px, py]) => { tx = px - (px - tx) * ns / s; ty = py - (py - ty) * ns / s; s = ns; };
    box.addEventListener("touchstart", (e) => {
      if (!this._isPhone()) return;
      moved = false;
      if (e.touches.length === 2) {
        const [a, b] = [local(e.touches[0]), local(e.touches[1])];
        g = { pinch: true, d: Math.hypot(a[0] - b[0], a[1] - b[1]), c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s, tx, ty };
      } else if (e.touches.length === 1) g = { pinch: false, p: local(e.touches[0]), tx, ty };
    }, { passive: true });
    box.addEventListener("touchmove", (e) => {
      if (!g || !this._isPhone()) return;
      if (g.pinch && e.touches.length === 2) {
        const [a, b] = [local(e.touches[0]), local(e.touches[1])], d = Math.hypot(a[0] - b[0], a[1] - b[1]), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        s = g.s; tx = g.tx; ty = g.ty; zoomAt(g.s * d / g.d, g.c); tx += c[0] - g.c[0]; ty += c[1] - g.c[1];
        moved = true; e.preventDefault(); apply();
      } else if (!g.pinch && s > 1 && e.touches.length === 1) {
        const p = local(e.touches[0]); tx = g.tx + p[0] - g.p[0]; ty = g.ty + p[1] - g.p[1];
        if (Math.hypot(p[0] - g.p[0], p[1] - g.p[1]) > 6) moved = true;
        e.preventDefault(); apply();
      }
    }, { passive: false });
    box.addEventListener("touchend", (e) => {
      if (!g || !this._isPhone()) return;
      if (!g.pinch && !moved && e.changedTouches.length === 1) {
        const now = Date.now();
        if (now - lastTap < 300) { if (s > 1) s = 1; else zoomAt(2.5, local(e.changedTouches[0])); apply(); lastTap = 0; }
        else lastTap = now;
      }
      if (e.touches.length === 0) g = null;
    });
    box.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    main.querySelector(".unzoom").addEventListener("click", () => { s = 1; apply(); });
  }
  _setSwear(p) {
    this._swearP = p;
    this._swearBox.style.setProperty("--p", p.toFixed(4));
    this._swearBox.setAttribute("aria-valuenow", Math.round(p * 100));
  }
  _awaitSwear() {
    const sw = this._swearBox, L = this._flapL, R = this._flapR;
    if (!sw || !L) return this._draw();
    // lay the cover shut and hold it there
    cancelAnimationFrame(this._uf); clearTimeout(this._ufT);
    this._wrap.querySelectorAll(".fmask").forEach(m => { m.style.display = "block"; m.style.transform = "scaleX(1)"; });
    L.style.display = R.style.display = "block";
    L.classList.add("back"); R.classList.add("back");
    L.style.transform = "rotateY(180deg)"; R.style.transform = "rotateY(-180deg)";
    L.querySelector(".shade").style.opacity = R.querySelector(".shade").style.opacity = 0;
    sw.classList.remove("done", "going", "back"); this._setSwear(0); sw.style.display = "flex";
    // phones get one full-width sheet instead of the three-panel fold, with the oath under the title
    const pc = this._wrap.querySelector(".pcover");
    if (this._isPhone()) { pc.appendChild(sw); pc.getAnimations().forEach(a => a.cancel()); pc.classList.add("shut"); }
    else { if (sw.parentNode !== this._wrap) this._wrap.insertBefore(sw, this._side); pc.classList.remove("shut"); this._fitSwear(); }
  }
  // On tablets the side column makes the card taller than the screen: keep the oath and seal inside the visible part.
  _fitSwear() {
    const sw = this._swearBox, wrap = this._wrap; if (!sw || !wrap) return;
    const go = () => {
      if (sw.classList.contains("done") || this._isPhone()) { sw.style.bottom = ""; return; }
      const r = wrap.getBoundingClientRect(), vis = Math.max(240, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
      sw.style.bottom = r.height - vis > 4 ? (r.height - vis + vis * .09) + "px" : "";
    };
    requestAnimationFrame(go); setTimeout(go, 600);
    if (!this._fitSwearOn) { this._fitSwearOn = true; window.addEventListener("resize", () => requestAnimationFrame(go)); }
  }

  // The side flaps of the folded parchment swing open in 3D. The card is
  // clipped to the part of the paper that has already been opened.
  _isPhone() { return (this._wrap?.getBoundingClientRect().width || 999) <= 600; }
  _unfold() {
    const L = this._flapL, R = this._flapR, wrap = this._wrap;
    if (!L) return;
    const pc = wrap.querySelector(".pcover");
    if (this._isPhone()) {
      // the cover sheet lifts away from the top edge like a page being turned up
      if (!pc.classList.contains("shut")) return;
      const a = pc.animate([{ transform: "perspective(1400px) rotateX(0deg)", opacity: 1 }, { transform: "perspective(1400px) rotateX(-75deg)", opacity: 1, offset: .75 },
        { transform: "perspective(1400px) rotateX(-95deg)", opacity: 0 }], { duration: 1300, delay: HOLD, easing: "cubic-bezier(.5,0,.3,1)", fill: "both" });
      a.onfinish = () => { pc.classList.remove("shut"); a.cancel(); };
      return;
    }
    const ML = wrap.querySelector(".fmask.l"), MR = wrap.querySelector(".fmask.r");
    const SL = L.querySelector(".shade"), SR = R.querySelector(".shade");
    ML.style.display = MR.style.display = "block";
    cancelAnimationFrame(this._uf);
    L.style.display = R.style.display = "block";
    const t0 = performance.now() + HOLD, dur = 1300;
    const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = (now) => {
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      const pr = ease(Math.min(1, t * 1.15)), pl = ease(Math.max(0, (t - .13) / .87));
      L.style.transform = `rotateY(${180 * (1 - pl)}deg)`; R.style.transform = `rotateY(${-180 * (1 - pr)}deg)`;
      L.classList.toggle("back", pl < .5); R.classList.toggle("back", pr < .5);
      SL.style.opacity = (.18 * (1 - Math.abs(1 - 2 * pl))).toFixed(3); SR.style.opacity = (.18 * (1 - Math.abs(1 - 2 * pr))).toFixed(3);
      // masks hide the outer panels that haven't been opened yet (scaled, never re-laid-out)
      const eL = 1 / 3 + Math.cos(Math.PI * pl) / 3, eR = 1 / 3 + Math.cos(Math.PI * pr) / 3;
      ML.style.transform = `scaleX(${(Math.min(1 / 3, eL) * 3).toFixed(4)})`; MR.style.transform = `scaleX(${(Math.min(1 / 3, eR) * 3).toFixed(4)})`;
      if (t < 1) this._uf = requestAnimationFrame(step);
      else done();
    };
    const done = () => { cancelAnimationFrame(this._uf); L.style.display = R.style.display = ML.style.display = MR.style.display = "none"; };
    L.classList.add("back"); R.classList.add("back");
    L.style.transform = "rotateY(180deg)"; R.style.transform = "rotateY(-180deg)";
    ML.style.transform = MR.style.transform = "scaleX(1)"; SL.style.opacity = SR.style.opacity = 0;
    clearTimeout(this._ufT); this._ufT = setTimeout(done, HOLD + dur + 400); // never leave it folded if frames are throttled
    this._uf = requestAnimationFrame(step);
  }

  // Ribbons are sized to the measured width of their lettering.
  _sizeRibbon(g, w) {
    const h = w / 2;
    g._band.setAttribute("x", -h); g._band.setAttribute("width", w);
    const [t0, t1, tm] = g._tall ? [-12, 14, 1] : [-7, 9, 1], tl = g.classList.contains("narrow") ? 6 : 11, tn = tl * 6 / 11;
    g._tails.setAttribute("d", `M${-h},${t0} L${-h - tl},${t0} L${-h - tn},${tm} L${-h - tl},${t1} L${-h},${t1} Z M${h},${t0} L${h + tl},${t0} L${h + tn},${tm} L${h + tl},${t1} L${h},${t1} Z`);
    if (g._note) { const r = ROOMS[g._rid]; g._note.setAttribute("transform", `translate(${r.label[0] + h + 20},${r.label[1] - 14})`); }
  }
  _fitLabels() {
    this._gLabels?.querySelectorAll(".lbl").forEach(g => {
      if (!g._txt) return;
      let tw = 0; try { tw = g._lines ? Math.max(...g._lines.map(t => t.getComputedTextLength())) : g._txt.getComputedTextLength(); } catch (e) {}
      if (tw > 0) this._sizeRibbon(g, tw + (g.classList.contains("narrow") ? 8 : 16));
    });
  }

  // ---------- parchment pop-ups ----------
  _svc(d, sv, data) { this._hass?.callService(d, sv, data); }
  _pop(html, bind, refresh) {
    const c = this._popEl.querySelector(".card2");
    clearInterval(this._camT);
    c.innerHTML = html + `<button class="btn close">Close</button>`;
    c.querySelector(".close").onclick = () => this._closePop();
    bind && bind(c);
    this._popRefresh = refresh ? () => refresh(c) : null;
    this._popRefresh && this._popRefresh();
    this._popEl.classList.add("open");
    c.animate([{ opacity: 0, transform: "scale(.92) rotate(-1deg)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
  }
  _closePop() { this._popEl.classList.remove("open"); clearInterval(this._camT); this._popRefresh = null; }
  _speakerHtml() {
    return `<div class="row"><button class="btn" data-m="media_previous_track">&#x23EE;</button><button class="btn" data-m="media_play_pause">&#x23EF; Play / Pause</button><button class="btn" data-m="media_next_track">&#x23ED;</button></div>
      <div class="lbl2">volume</div><input type="range" class="ink vol" min="0" max="100">`;
  }
  _bindSpeaker(c, eid) {
    c.querySelectorAll("[data-m]").forEach(b => b.onclick = () => this._svc("media_player", b.dataset.m, { entity_id: eid }));
    const v = c.querySelector(".vol");
    if (v) {
      v.onpointerdown = () => (v._drag = true); v.onpointerup = () => (v._drag = false);
      v.onchange = () => { v._drag = false; this._svc("media_player", "volume_set", { entity_id: eid, volume_level: v.value / 100 }); };
    }
  }
  _refreshVol(c, eid) {
    const v = c.querySelector(".vol"), s = this._hass.states[eid];
    if (v && !v._drag) v.value = Math.round((s?.attributes.volume_level || 0) * 100);
  }
  _nowPlaying(s) {
    if (!s || ["off", "standby", "unavailable", "unknown"].includes(s.state)) return null;
    const a = s.attributes, t = [a.media_title, a.media_artist].filter(Boolean).join(" — ") || a.app_name || "";
    return (s.state === "playing" ? "Now playing" : s.state === "paused" ? "Paused" : "Awake") + (t ? ": " + t : "");
  }
  _tvPop(tv) {
    const html = `<h2>${tv.name}</h2><div class="subt"></div>` + (tv.remote ? `
      <div class="remote"><div class="pad">
        <span></span><button class="btn" data-c="up">&#x25B2;</button><span></span>
        <button class="btn" data-c="left">&#x25C0;</button><button class="btn" data-c="select">&#x25CF;</button><button class="btn" data-c="right">&#x25B6;</button>
        <span></span><button class="btn" data-c="down">&#x25BC;</button><span></span></div>
        <div class="side-btns"><button class="btn" data-c="menu">Menu</button><button class="btn" data-c="home">Home</button><button class="btn" data-c="play_pause">&#x23EF; Play / Pause</button></div></div>
      <div class="row" style="margin-top:10px"><button class="btn" data-c="volume_down">Vol &minus;</button><button class="btn" data-c="volume_up">Vol +</button><button class="btn sleep">&#x23FB; Sleep</button></div>` : this._speakerHtml());
    this._pop(html, (c) => {
      if (tv.remote) {
        c.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
          const s = this._hass.states[tv.player], asleep = !s || ["off", "standby", "unknown"].includes(s.state);
          if (b.dataset.c === "home" && asleep) this._svc("remote", "turn_on", { entity_id: tv.remote });
          this._svc("remote", "send_command", { entity_id: tv.remote, command: b.dataset.c });
        });
        c.querySelector(".sleep").onclick = () => this._svc("remote", "turn_off", { entity_id: tv.remote });
      } else this._bindSpeaker(c, tv.player);
    }, (c) => {
      const np = this._nowPlaying(this._hass.states[tv.player]);
      c.querySelector(".subt").textContent = np || (tv.remote ? "The TV is asleep. Home wakes it." : "The screen is dark.");
      if (!tv.remote) this._refreshVol(c, tv.player);
    });
  }
  _speakerPop(eid, title) {
    this._pop(`<h2>${title}</h2><div class="subt"></div>${this._speakerHtml()}`, (c) => this._bindSpeaker(c, eid), (c) => {
      c.querySelector(".subt").textContent = this._nowPlaying(this._hass.states[eid]) || "silence, for now";
      this._refreshVol(c, eid);
    });
  }
  _lightPop(eid) {
    const s0 = this._hass.states[eid], name = s0?.attributes.friendly_name || eid;
    this._pop(`<h2>${name}</h2><div class="subt"></div>
      <div class="row"><button class="btn tog">Light / Snuff</button><button class="btn" data-b="15">Dim</button><button class="btn" data-b="60">Half</button><button class="btn" data-b="100">Full</button></div>
      <div class="lbl2">brightness</div><input type="range" class="ink bri" min="1" max="100">`, (c) => {
      c.querySelector(".tog").onclick = () => this._svc("light", "toggle", { entity_id: eid });
      c.querySelectorAll("[data-b]").forEach(b => b.onclick = () => this._svc("light", "turn_on", { entity_id: eid, brightness_pct: +b.dataset.b }));
      const r = c.querySelector(".bri");
      r.onpointerdown = () => (r._drag = true); r.onpointerup = () => (r._drag = false);
      r.onchange = () => { r._drag = false; this._svc("light", "turn_on", { entity_id: eid, brightness_pct: +r.value }); };
    }, (c) => {
      const s = this._hass.states[eid], r = c.querySelector(".bri");
      const pct = s?.attributes.brightness != null ? Math.round(s.attributes.brightness / 2.55) : null;
      c.querySelector(".subt").textContent = !s || s.state === "unavailable" ? "out of reach — this light isn't answering"
        : s.state === "on" ? (pct != null ? `the candle burns at ${pct}%` : "the candle burns") : "the candle sleeps";
      if (!r._drag && pct != null) r.value = pct;
      r.disabled = !!s && s.state === "on" && pct == null;
    });
  }
  _camPop(cam) {
    const s = this._hass.states[cam];
    this._pop(`<h2>${s?.attributes.friendly_name || cam}</h2><div class="subt">something watches…</div><img class="campic" alt="">
      <div class="row" style="margin-top:10px"><button class="btn full">Open the full view</button></div>`, (c) => {
      const img = c.querySelector(".campic");
      const load = () => { const p = this._hass.states[cam]?.attributes.entity_picture; if (p) img.src = p + (p.includes("?") ? "&" : "?") + "t=" + Date.now(); };
      load(); this._camT = setInterval(load, 2500);
      c.querySelector(".full").onclick = () => { this._closePop(); this._more(cam); };
    });
  }
  _spellBanner(name) {
    const b = this.shadowRoot.querySelector(".banner-spell");
    b.textContent = `✦ ${name} ✦`;
    b.getAnimations().forEach(a => a.cancel());
    b.animate([{ opacity: 0, transform: "translateX(-50%) scaleX(.15)" }, { opacity: 1, transform: "translateX(-50%) scaleX(1)", offset: .12 },
      { opacity: 1, transform: "translateX(-50%) scaleX(1)", offset: .85 }, { opacity: 0, transform: "translateX(-50%) scaleX(1)" }], { duration: 3800, easing: "ease-out", fill: "both" });
  }

  _wallIsVertical(x, y) {
    for (const r of Object.values(ROOMS)) for (let i = 0; i < r.poly.length; i++) {
      const [x1, y1] = r.poly[i], [x2, y2] = r.poly[(i + 1) % r.poly.length];
      if (x1 === x2 && x1 === x && y >= Math.min(y1, y2) && y <= Math.max(y1, y2)) return true;
    }
    return false;
  }
  _more(eid) { this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: eid }, bubbles: true, composed: true })); }
  _toggle(eid) {
    const s = this._hass?.states[eid];
    if (!s || s.state === "unavailable") return this._more(eid);
    this._hass.callService("light", "toggle", { entity_id: eid });
  }
  _tapRoom(rid) {
    const r = ROOMS[rid];
    const eid = CANDLES.find(c => this._roomOfPoint(c[1], c[2]) === rid)?.[0] || r.temp || r.sensors[0];
    if (eid) this._more(eid);
  }
  _roomOfPoint(x, y) {
    for (const [rid, r] of Object.entries(ROOMS)) {
      let inside = false; const p = r.poly;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++)
        if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) inside = !inside;
      if (inside) return rid;
    }
  }
  _prints(steps, onStep, cls) {
    steps.forEach((s, i) => setTimeout(() => {
      const p = el("path", { d: FOOT, class: cls ? "print " + cls : "print", transform: `translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) rotate(${s.ang.toFixed(0)}) scale(${s.side > 0 ? -1.35 : 1.35},1.35)` }, this._gPrints);
      requestAnimationFrame(() => { p.style.opacity = .85; setTimeout(() => { p.classList.add("fade"); p.style.opacity = 0; }, 900); });
      setTimeout(() => p.remove(), 9000);
      onStep && onStep(i, s);
    }, i * STEP_MS));
  }
  _placeTag(w) {
    const t = this._tagEls?.[w.id];
    if (t) t.setAttribute("transform", `translate(${w.x.toFixed(1)},${w.y.toFixed(1)})`);
  }

  _render() {
    if (!this._hass || !this._svg) return;
    if (this._perf) this._perf.renders++;
    const st = (e) => this._hass.states[e];
    let lit = 0;
    for (const c of this._candles) {
      const s = st(c.eid)?.state;
      const on = s === "on"; if (on) lit++;
      c.g.classList.toggle("lit", on);
      c.halo.setAttribute("opacity", on ? 1 : 0);
      c.g.classList.toggle("gone", !s || s === "unavailable");
    }
    this.shadowRoot.querySelector(".lit").textContent = `· ${lit} candle${lit === 1 ? "" : "s"} lit`;
    for (const [rid, t] of Object.entries(this._temps)) {
      const s = st(ROOMS[rid].temp);
      t.textContent = s && !isNaN(parseFloat(s.state)) ? `${Math.round(parseFloat(s.state))}°` : "";
    }
    for (const [rid, n] of Object.entries(this._notes)) n.style.display = ROOMS[rid].music.some(e => st(e)?.state === "playing") ? "" : "none";
    for (const e of this._eyes) {
      const alert = st(e.sensor)?.state === "on", gone = !st(e.cam) || st(e.cam).state === "unavailable";
      e.g.classList.toggle("alert", alert); e.pupil.setAttribute("r", alert ? 4.6 : 3.2);
      e.g.style.opacity = gone ? .35 : 1;
    }
    for (const t of this._tvs) { const s = st(t.tv.player)?.state; t.g.classList.toggle("on", !!s && !["off", "standby", "unavailable", "unknown"].includes(s)); }
    if (this._popRefresh) try { this._popRefresh(); } catch (e) {}
    for (const br of this._brooms || []) {
      const s = br.b.sensor ? st(br.b.sensor)?.state : "on", home = s === "on", away = s === "off";
      br.g.classList.toggle("home", home); br.g.classList.toggle("away", away);
      br.name.textContent = away ? `${br.b.name} · out flying` : br.b.name;
    }
    if (this._gdoor) {
      const s = st(EXTRAS.garageDoor)?.state;
      const open = s === "open" || s === "opening", known = ["open", "opening", "closed", "closing"].includes(s);
      this._gdoor.classList.toggle("open", open); this._gdoor.classList.toggle("unk", !known);
      this._gdoor.classList.toggle("moving", s === "opening" || s === "closing");
    }
    const heating = EXTRAS.heat.some(h => st(h)?.attributes?.hvac_action === "heating");
    this._hearth?.classList.toggle("roar", heating);
    this._hearth?.setAttribute("aria-label", heating ? "The hearth roars: the heat is on" : "The hearth sleeps: the heat is off");
    const rk = st(EXTRAS.rocky), rr = (st(EXTRAS.rockyRoom)?.state || "").toLowerCase();
    const rkRoom = Object.entries(ROOMS).find(([, r]) => r.name.toLowerCase() === rr)?.[0] ||
      Object.entries(ROOMS).find(([, r]) => rr && rr.includes(r.name.toLowerCase().split(/[ ']/)[0]))?.[0];
    if (rk && (rkRoom || rk.state === "docked")) {
      const atDock = rk.state === "docked" || !rkRoom, [x, y] = atDock ? EXTRAS.rockyDock : ROOMS[rkRoom].spot;
      this._rocky.style.display = ""; this._rocky.setAttribute("transform", atDock ? `translate(${x},${y})` : `translate(${x + 45},${y - 30})`);
      this._rocky.classList.toggle("cleaning", rk.state === "cleaning");
      const word = { cleaning: "sweeping", docked: "resting", returning: "heading home", paused: "pausing", idle: "idle", error: "stuck!" }[rk.state] || rk.state;
      this._rocky.querySelector("text").textContent = `Rocky · ${word}`;
    } else this._rocky.style.display = "none";
    for (const l of this._leaves || []) {
      const s = st(l.eid)?.state, k = s === "on" ? "open" : s === "off" ? "shut" : "unk";
      if (k === l.st) continue;
      l.st = k;
      l.g.classList.toggle("open", k === "open"); l.g.classList.toggle("unk", k === "unk");
      l.g.style.transform = `rotate(${k === "open" ? 0 : k === "shut" ? l.shut : l.shut / 2}deg)`;
    }
    for (const w of this._wins || []) {
      const s = st(w.eid)?.state, k = s === "on" ? "open" : s === "off" ? "shut" : "unk";
      if (k === w.st) continue;
      w.st = k;
      w.g.classList.toggle("open", k === "open"); w.g.classList.toggle("unk", k === "unk");
    }
    this._doorLbls.innerHTML = "";
    const note = (x, y, txt) => { el("text", { x, y, class: "doorlbl" }, this._doorLbls).textContent = txt; };
    if (st(EXTRAS.frontLock)?.state === "unlocked") note(456, 560, "unlocked!");
    if (["open", "opening"].includes(st(EXTRAS.garageDoor)?.state)) note(735, 600, "garage door open");
    if (st(EXTRAS.backDoor)?.state === "on") note(268, 160, "door ajar");
    this._tagEls ||= {};
    const live = new Set(), perRoom = {};
    for (const w of this._walkers) {
      live.add(w.id);
      let t = this._tagEls[w.id];
      if (!t) {
        t = this._tagEls[w.id] = el("g", { class: "tag" }, this._gTags);
        el("path", { d: FOOT, class: "idle", transform: "translate(-5,0) scale(1.2)", fill: "#2a170a" }, t);
        el("path", { d: FOOT, class: "idle r", transform: "translate(5,-3) scale(-1.2,1.2)", fill: "#2a170a" }, t);
        el("path", { class: "banner", d: "" }, t);
        el("text", { class: "tagtext", y: 25 }, t);
      }
      if (!w.moving) {
        const n = (perRoom[w.room] = (perRoom[w.room] || 0) + 1) - 1;
        w.x = ROOMS[w.room].spot[0] + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 60; w.y = ROOMS[w.room].spot[1];
      }
      const label = w.name || "Someone";
      t.querySelector("text").textContent = label;
      const half = label.length * 3.8 + 10;
      t.querySelector(".banner").setAttribute("d", `M${-half},13 L${half},13 L${half - 5},20 L${half},28 L${-half},28 L${-half + 5},20 Z`);
      t.querySelectorAll(".idle").forEach(p => (p.style.display = w.moving ? "none" : ""));
      this._placeTag(w);
    }
    for (const id of Object.keys(this._tagEls)) if (!live.has(id)) { this._tagEls[id].remove(); delete this._tagEls[id]; }
    this._sky(st);
    const home = [], toks = [];
    for (const [e, n] of EXTRAS.people) {
      const p = st(e), s = p?.state, trk = st(p?.attributes?.source || "");
      const batt = parseFloat(trk?.attributes?.battery_level);
      const low = !isNaN(batt) && batt < EXTRAS.lowBattery;
      const lost = !p || ["unavailable", "unknown"].includes(s);
      if (s === "home" && !low) { home.push(n); continue; }
      if (s === "home") home.push(n);
      if (s === "home" && !lost) { toks.push({ n, where: "at home", warn: `phone fading (${Math.round(batt)}%)`, lost: false }); continue; }
      const zone = Object.values(this._hass.states).find(z => z.entity_id.startsWith("zone.") && z.attributes.friendly_name === s);
      const where = lost ? "whereabouts unknown" : s === "not_home" ? "out and about" : (zone?.attributes.friendly_name || s).replace(/^Grocery Shopping - /, "at ");
      const since = p?.last_changed ? this._since(Date.parse(p.last_changed)) : "";
      toks.push({ n, where: where + (since && !lost ? `, ${since}` : ""), warn: lost ? "lost — no word from the phone" : low ? `lost? phone at ${Math.round(batt)}%` : "", lost: lost || low });
    }
    const lg = this.shadowRoot.querySelector(".legend");
    const html = `<span><b>At home:</b> ${home.join(", ") || "nobody"}</span>` + `<span><b>Wanderers about:</b> ${this._walkers.length}</span>`;
    if (lg.innerHTML !== html) lg.innerHTML = html;
    const feet = `<svg viewBox="-12 -12 24 28"><path d="${FOOT}" transform="translate(-4,0) scale(1.15)" fill="#2a170a"/><path d="${FOOT}" transform="translate(4,6) scale(-1.15,1.15)" fill="#2a170a"/></svg>`;
    const ab = toks.length ? `<div class="hd">BEYOND THE GROUNDS</div>` + toks.map(t =>
      `<div class="tok${t.lost ? " lost" : ""}">${feet}<div><span class="nm">${t.n}</span><span class="where">${t.where}</span>${t.warn ? `<span class="where warn">${t.warn}</span>` : ""}</div></div>`).join("") : "";
    const abEl = this.shadowRoot.querySelector(".abroad");
    if (abEl.innerHTML !== ab) abEl.innerHTML = ab;
  }
  _since(t) {
    const m = (Date.now() - t) / 60e3;
    if (m < 2) return "just now";
    if (m < 60) return `for ${Math.round(m)} min`;
    if (m < 24 * 60) return `since ${new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase().replace(" ", "")}`;
    return `for ${Math.round(m / 1440)} day${m < 2880 ? "" : "s"}`;
  }
  // Night darkens the parchment (candles glow brighter); rain, snow, fog and storms drift across it.
  _sky(st) {
    const sun = st(EXTRAS.sun), elev = parseFloat(sun?.attributes?.elevation);
    const phase = !sun ? "day" : !isNaN(elev) ? (elev < -6 ? "night" : elev < 4 ? "dusk" : "day") : (sun.state === "below_horizon" ? "night" : "day");
    const wx = EXTRAS.weather.map(st).find(w => w && !["unavailable", "unknown"].includes(w.state));
    const cond = wx?.state || "";
    const fx = (SKY_FX[cond] || "").split(" ").filter(Boolean);
    const key = phase + "|" + cond;
    if (this._skyKey !== key) {
      this._skyKey = key;
      this._wrap.classList.remove("day", "dusk", "night", "rain", "heavy", "storm", "snow", "fog", "overcast");
      this._wrap.classList.add(phase, ...fx);
    }
    let word = SKY_WORDS[cond] || "";
    if (phase === "night" && cond === "sunny") word = "a clear night";
    if (phase !== "day" && cond === "partlycloudy") word = phase === "night" ? "a cloudy night" : "cloud at dusk";
    const temp = wx && !isNaN(parseFloat(wx.attributes.temperature)) ? `${Math.round(wx.attributes.temperature)}°` : "";
    const txt = [temp, word].filter(Boolean).join(", ");
    const sn = this.shadowRoot.querySelector(".skynote");
    const out = txt ? `· ${txt}` : "";
    if (sn.textContent !== out) sn.textContent = out;
  }

  _demo() {
    const w = this._spawn("kitchen", Date.now(), "Demo", false); this._render();
    const legs = ["living", "hallway", "jordan", "hallway", "living", "master_bed"];
    let i = 0;
    const next = () => {
      if (i >= legs.length) { setTimeout(() => { this._walkers = this._walkers.filter(x => x !== w); this._save(); this._render(); }, 4000); return; }
      const r = route(w.room, legs[i++]); this._walk(w, r.pts, Date.now()); this._render();
      setTimeout(next, stepsAlong(r.pts).length * STEP_MS + 900);
    };
    setTimeout(next, 800);
  }
}
// @font-face inside a shadow root is ignored, so the map's fonts are loaded once into the page itself.
if (!document.getElementById("mm-fonts")) {
  const l = document.createElement("link");
  l.id = "mm-fonts"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Grenze+Gotisch:wght@500&family=La+Belle+Aurore&display=swap";
  document.head.appendChild(l);
}
if (!customElements.get("marauders-map-card")) customElements.define("marauders-map-card", MaraudersMapCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "marauders-map-card", name: "Family Map", description: "Folded parchment floor plan that inks itself in, with footsteps, candles and spells" });

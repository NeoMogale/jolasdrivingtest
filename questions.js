// questions.js - Complete Question Database for HMV Test Series
// Questions organized by Test 1, Test 2, Test 3 separately

const drivingQuestions = {
    // ===== METADATA =====
    testInfo: {
        testName: "HMV Learner's Licence Test Series",
        institution: "South African Driving School",
        version: "2.0.0",
        lastUpdated: "2023-10-15",
        passMark: 75, // Percentage
        seriesDescription: "Complete Tests 1, 2, and 3 in sequence. Each test must be completed before the next one unlocks."
    },

    // ===== QUESTIONS ORGANIZED BY TEST =====
    questions: {
        // ============ TEST 1 (64 Questions) ============
        test1: [
            {
                id: 1,
                text: "What are the requirements for a vehicle operated on a public road, with regard to excessive noise?",
                options: [
                    "Excessive noise is acceptable during festive seasons.",
                    "No person shall operate a vehicle on a public road in such a manner that it causes any excessive noise.",
                    "There are no requirements with regard to excessive noise on a public road."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "general"],
                image: "images/crossing_roadway_sign.jpg", // FIXED: Removed extra "images/"
                source: "Test 1, Question 1",
                difficulty: "easy"
            },
            {
                id: 2,
                text: "This sign advises drivers of heavy vehicles ….",
                options: [
                    "To engage the lower gear to keep to a lower constant speed and to prevent brake overheating.",
                    "That learner drivers should not drive there as it is too dangerous",
                    "That they should be travelling at the lowest gear"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road"],
                image: "images/T1Q2.JPG", // FIXED: Changed to lowercase .jpg
                source: "Test 1, Question 2",
                difficulty: "easy"
            },
            {
                id: 3,
                text: "Which of the following statements is correct? A silencer ….",
                options: [
                    "Must be fitted to a vehicle to restrict engine noise to acceptable levels",
                    "With a small hole is acceptable",
                    "Need to be fitted"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/right_of_way_sign.jpg",
                source: "Test 1, Question 3",
                difficulty: "medium"
            },
            {
                id: 4,
                text: "Where do you find this sign?",
                options: [
                    "On any public road indicating single exit lanes",
                    "On a freeway indicating dedicated exit lanes",
                    "Only in town or suburbs."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q4.JPG", // FIXED: Changed to lowercase .jpg
                source: "Test 1, Demo Question 4",
                difficulty: "easy"
            },
            {
                id: 5,
                text: "When flags have to be used to indicate projections …",
                options: [
                    "They must be any size red flag.",
                    "The may be any colour as long they are visible.",
                    "They must be red ,and at least 300mm x 300mm"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "heavy_vehicle_specific"],
                image: "images/noise_requirement.jpg",
                source: "Test 1, Question 1",
                difficulty: "easy"
            },
            {
                id: 6,
                text: "This sign indicates to the driver of a vehicle that ….",
                options: [
                    "The maximum speed limit in the right hand lane is 80km per hour.",
                    "The minimum speed limit in the right hand lane is permanently 80km per hour.",
                    "The minimum speed limit in the right hand lane is temporarily 80km per hour."
                ],
                correctAnswer: 2,
                category: ["road_signs", "heavy_vehicle_specific"],
                image: "images/T1Q6.JPG", // FIXED: Added slash
                source: "Test 1, Question 2",
                difficulty: "medium"
            },
            {
                id: 7,
                text: "When overtaking is prohibited?",
                options: [
                    "When approaching any place when passing could create hazard to traffic approaching from the opposite direction",
                    "When passing a school",
                    "When driving at night"
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/silencer_diagram.jpg",
                source: "Test 1, Question 3",
                difficulty: "medium"
            },
            {
                id: 8,
                text: "This signal indicates that …….",
                options: [
                    "There is no throughway there",
                    "It is a traffic lane that vehicles may not enter",
                    "there is an unguarded railway crossing ahead"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q8.JPG", // FIXED: Added slash
                source: "Test 1, Question 4",
                difficulty: "medium"
            },
            {
                id: 9,
                text: "If travelling in a goods vehicle towing a trailer how many emergency warning signs (triangles) must you carry?",
                options: [
                    "Only one",
                    "Warning triangles are not compulsory",
                    "A minimum of two warning sign(triangles)"
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/projection_flags.jpg",
                source: "Test 1, Question 5",
                difficulty: "hard"
            },
            {
                id: 10,
                text: "When seeing this sign the driver knows that he/she must …",
                options: [
                    "May only pass the obstacle on the left-hand side",
                    "Must turn left",
                    "Must proceed to the left lane only"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images/T1Q10.JPG", // FIXED: Added slash
                source: "Test 1, Question 6",
                difficulty: "medium"
            },
            {
                id: 11,
                text: "What must you use to shift from one gear to another gear?",
                options: [
                    "Foot brake and gear lever",
                    "Parking brake and the clutch",
                    "Gear lever and the clutch"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 7",
                difficulty: "easy"
            },
            {
                id: 12,
                text: "When driving a motor vehicle, what is a minimum safe following distance to maintain when following another vehicle?",
                options: [
                    "A driver may drive as close as possible so that overtaking will be easier.",
                    "Five meter at 100km/h.",
                    "A distance determined by means of the two second rule."
                ],
                correctAnswer: 2,
                category: ["road_markings"],
                image: "images/lane_marking_signal.jpg",
                source: "Test 1, Question 8",
                difficulty: "medium"
            },
            {
                id: 13,
                text: "When the driver sees this sign, he/she must …",
                options: [
                    "Turn left at the next road if he /she drive a delivery vehicle.",
                    "Turn left if he/she drives goods vehicle.",
                    "Turn left at the stop sign."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/T2Q20.jpg", // FIXED: Added slash
                source: "Test 1, Question 9",
                difficulty: "medium"
            },
            {
                id: 14,
                text: "What is the duty of a driver regarding pedestrians crossing a roadway within a pedestrian crossing?",
                options: [
                    "A driver must yield to all pedestrians wishing to cross or enter a public roadway",
                    "A driver must yield right of way to a pedestrian crossing a roadway within a pedestrian crossing.",
                    "A driver must only stop for a pedestrian wishing to enter the roadway at a pedestrian signal."
                ],
                correctAnswer: 1,
                category: ["pedestrians", "rules_of_the_road"],
                image: "images/pedestrian_crossing_sign.jpg", // FIXED: Added slash
                source: "Test 1, Question 14",
                difficulty: "easy"
            },
            {
                id: 15,
                text: "This sign indicates to driver that a high speed exit is …ahead?",
                options: [
                    "300 meters.",
                    "3 km.",
                    "30 meters."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/T1Q15.jpg", // FIXED: Added slash
                source: "Test 1, Question 15",
                difficulty: "medium"
            },
            {
                id: 16,
                text: "The use of a temporary sign implies that for some reason …..",
                options: [
                    "Traffic has to move slowly.",
                    "The rules of the do not apply.",
                    "Circumstances on the road way are not normal."
                ],
                correctAnswer: 2,
                category: ["road_signs", "general"],
                image: "images/temporary_sign.jpg", // FIXED: Added slash
                source: "Test 1, Question 16",
                difficulty: "easy"
            },
            {
                id: 17,
                text: "This sign indicates to the driver of a vehicle that...",
                options: [
                    "The roadway to the left is not a through road.",
                    "You are not allowed to turn right there.",
                    "Only residents may turn left"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/T1Q17.jpg", // FIXED: Added slash
                source: "Test 1, Question 17",
                difficulty: "medium"
            },
            {
                id: 18,
                text: "What is the maximum period of time that a vehicle may be parked in one place on a road outside urban areas?",
                options: [
                    "Seven days",
                    "24 hours",
                    "48 hours"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road"],
                image: "images/parking_time_limit.jpg",
                source: "Test 1, Question 18",
                difficulty: "medium"
            },
            {
                id: 19,
                text: "The appropriate reaction to this sign would be to ...",
                options: [
                    "Keep left",
                    "Turn right at the next intersection",
                    "Be on the lookout for vehicles doing lane changes, especially from the left"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images/T1Q19.jpg", // FIXED: Added slash
                source: "Test 1, Question 19",
                difficulty: "easy"
            },
            {
                id: 20,
                text: "The lights of your vehicle parked on a public road between sunset and sunrise need not kept lighted when the vehicle is parked...\n\n(i) 10m from a lighted street lamp.\n\n(ii) In a demarcated parking area.\n\n(iii) Next to the roadway of the road.\n\n\nSELECT THE CORRECT COMBINATION",
                options: [
                    "Only (i) and (iii) are correct",
                    "Only (ii) and (iii) are correct",
                    "All of the above are correct"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/parking_lights_diagram.jpg",
                source: "Test 1, Question 20",
                difficulty: "hard"
            },
            {
                id: 21,
                text: "This road marking ...",
                options: [
                    "Shows that overtaking is not allowed",
                    "Divides the road into two lanes",
                    "Is only found in a parking area"
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images/T1Q21.jpg", // FIXED: Added slash
                source: "Test 1, Question 21",
                difficulty: "easy"
            },
            {
                id: 22,
                text: "To select a gear, you must use numbers ….",
                options: [
                    "5 and 8",
                    "7 and 9",
                    "6 and 8"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 10",
                difficulty: "easy"
            },
            {
                id: 23,
                text: "Which statement is correct?",
                options: [
                    "A heavy motor vehicle may not be used on a public road if it is fitted with a spot lamp which can emit a beam of light that can be deflected in any direction.",
                    "A heavy vehicle may be fitted with a spot lamp to warn others of road works.",
                    "A heavy motor vehicle may be fitted with a spot lamp to add an extra beam."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/spot_lamp_diagram.jpg",
                source: "Test 1, Question 23",
                difficulty: "medium"
            },
            {
                id: 24,
                text: "This sign shows the driver of the vehicle that …",
                options: [
                    "The road turns to the right only.",
                    "There is an alternate route at the next intersection to the right.",
                    "At the next intersection the driver must turn right."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q24.jpg", // FIXED: Added slash
                source: "Test 1, Question 24",
                difficulty: "easy"
            },
            {
                id: 25,
                text: "Control no. 5 is the …",
                options: [
                    "Steering wheel",
                    "Accelerator",
                    "Direction indicator"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 25",
                difficulty: "easy"
            },
            {
                id: 26,
                text: "Where may you legally stop with your vehicle?",
                options: [
                    "4 m from a tunnel",
                    "6 m from a railway crossing reserve",
                    "5 m from a pedestrian crossing"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road"],
                image: "images/stopping_distances_diagram.jpg",
                source: "Test 1, Question 26",
                difficulty: "medium"
            },
            {
                id: 27,
                text: "When are you allowed to drive in the section left of the yellow line, in the sketch below?\n\n(i) any time when you want to allow another vehicle to pass you\n(ii) in day time when you want to allow another vehicle to pass you\n(iii) when on the freeway with 2 lanes in both directions, you want to drive slower than 120km/h\n(iv) when you have a flat tyre and you want to park to change it\n\nSELECT THE CORRECT COMBINATION",
                options: [
                    "(i), (iii) and (iv) only are correct",
                    "(ii) and (iv) only are correct",
                    "all of the above is correct"
                ],
                correctAnswer: 1,
                category: ["road_markings", "rules_of_the_road"],
                image: "images/T1Q27.jpg", // FIXED: Added slash
                source: "Test 1, Question 27",
                difficulty: "hard"
            },
            {
                id: 28,
                text: "Trailers of which the gross vehicle mass does not exceed 10000 kg …..",
                options: [
                    "Are not required to fit yellow reflective to the vehicle.",
                    "Shall be fitted with yellow reflective material to the sides of the vehicle only.",
                    "Shall be fitted with yellow reflective material to the sides and the rear of the vehicle."
                ],
                correctAnswer: 0, //unsure 
                category: ["heavy_vehicle_specific"],
                image: "images/reflective_material_diagram.jpg",
                source: "Test 1, Question 28",
                difficulty: "hard"
            },
            {
                id: 29,
                text: "This road marking warns the driver that …",
                options: [
                    "There is pedestrian crossing in the road",
                    "He/she should be on the lookout for a level crossing",
                    "There is speed hump in the road"
                ],
                correctAnswer: 2,
                category: ["road_markings"],
                image: "images/T1Q29.jpg", // FIXED: Added slash
                source: "Test 1, Question 29",
                difficulty: "easy"
            },
            {
                id: 30,
                text: "What is the requirement of a driver entering a public road?",
                options: [
                    "The driver must always stop before entering or crossing a public road",
                    "The driver shall not enter a public road unless it can be done safely for him/herself and other traffic.",
                    "The driver does not always have to slow down before entering or crossing a public road."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/entering_road_diagram.jpg",
                source: "Test 1, Question 30",
                difficulty: "easy"
            },
            {
                id: 31,
                text: "The sign inform us that …",
                options: [
                    "Buses may park there",
                    "Parking is restricted to 12 hours",
                    "Parking space may be used after 12 noon only."
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific"],
                image: "images/T1Q31.jpg", // FIXED: Added slash
                source: "Test 1, Question 28",
                difficulty: "hard"
            },
            {
                id: 32,
                text: "What type of brakes must be fitted on a heavy motor vehicle?",
                options: [
                    "Service brakes ,parking brakes and emergency brakes",
                    "Parking brake only",
                    "Service brakes only"
                ],
                correctAnswer: 0,
                category: ["road_markings"],
                image: "images/speed_hump_marking.jpg",
                source: "Test 1, Question 29",
                difficulty: "easy"
            },
            {
                id: 33,
                text: "This road marking warns the road user that …",
                options: [
                    "The right lane may be used by vehicles in opposite directions at different times",
                    "No overtaking is allowed",
                    "The road will split"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/T3Q29.jpg", // FIXED: Added slash
                source: "Test 1, Question 30",
                difficulty: "easy"
            },
            {
                id: 34,
                text: "In order to draw attention, the background of temporary signs is usually …",
                options: [
                    "White",
                    "Red",
                    "Yellow"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/entering_road_diagram.jpg",
                source: "Test 1, Question 30",
                difficulty: "easy"
            },
            {
                id: 35,
                text: "The flag signal that is being shown is instructing the driver to…",
                options: [
                    "Be careful of construction vehicles",
                    "Proceed",
                    "Stop and pass on the right side when it is safe to do."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/T135.jpg", // FIXED: Added slash
                source: "Test 1, Question 30",
                difficulty: "easy"
            },
            {
                id: 36,
                text: "You may...",
                options: [
                    "Allow a passenger to give hand signals on behalf of the driver.",
                    "Allow a child to sit on the passenger's lap on the front seat",
                    "Put your arm out of the window only to give legal hand signals."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/hand_signals.jpg",
                source: "Test 1, Question 36",
                difficulty: "easy"
            },
            {
                id: 37,
                text: "Number... is not found in an automatic vehicle.",
                options: [
                    "2",
                    "6",
                    "8"
                ],
                correctAnswer: 2, 
                category: ["vehicle_controls"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 37",
                difficulty: "medium"
            },
            {
                id: 38,
                text: "Before this road marking one would usually find the following sign...",
                options: [
                    "A marked pedestrian crossing ahead",
                    "Level crossing ahead",
                    "You must be on the lookout for cyclists."
                ],
                correctAnswer: 0,
                category: ["road_markings", "road_signs"],
                image: "images/T1Q38.jpg", // FIXED: Added slash
                source: "Test 1, Question 38",
                difficulty: "medium"
            },
            {
                id: 39,
                text: "Your vehicle's headlights must be switched on...\n(i) At any time of the day when you cannot see persons and vehicles 150 m in front of you. \n(ii) From sunset to sunrise. \n(iii) When it rains and you cannot see vehicles 100 m in front of you.",
                options: [
                    "(i) and (ii) only are correct",
                    "All of the above are correct",
                    "(ii) only is correct"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/headlights_diagram.jpg",
                source: "Test 1, Question 39",
                difficulty: "medium"
            },
            {
                id: 40,
                text: "When may you stop in front of this sign?",
                options: [
                    "Never",
                    "Only when you want to look at the scenery",
                    "Only when picking up passengers"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/T1Q40.jpg", // FIXED: Added slash
                source: "Test 1, Question 40",
                difficulty: "easy"
            },
            {
                id: 41,
                text: "The following vehicles are not allowed on a freeway?",
                options: [
                    "A tractor, except when it is used in connection with the construction or maintenance of the freeway",
                    "A vehicle driven by a learner driver",
                    "A vehicle used for the conveyance of the school children."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "freeway"],
                image: "images/freeway_restrictions.jpg",
                source: "Test 1, Question 41",
                difficulty: "medium"
            },
            {
                id: 42,
                text: "This road marking which is next to the black arrow tells you that you...",
                options: [
                    "You may stop on the red line",
                    "You may not stop there during selected periods indicated by another appropriate road sign.",
                    "You may stop adjacent to a red line."
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images/T1Q42.jpg", // FIXED: Added slash
                source: "Test 1, Question 42",
                difficulty: "medium"
            },
            {
                id: 43,
                text: "Which one of the following statements is true?",
                options: [
                    "A heavy motor vehicle may not be used on a public road if the fuel tank is not fitted with a fuel cap.",
                    "A heavy vehicle may be used on a public road with an ineffective fuel cap if the tank is no full and the opening is closed with a rag.",
                    "A heavy vehicle maybe used on public road with an ineffective fuel cap, as long as the driver will not be travelling fast"
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/fuel_cap_diagram.jpg",
                source: "Test 1, Question 43",
                difficulty: "medium"
            },
            {
                id: 44,
                text: "This road marking indicates to drivers that …",
                options: [
                    "Drivers should proceed straight only if it is safe to do so.",
                    "They may proceed only in the direction indicated by the arrow",
                    "They may proceed to the left only if the lane to the left is clear."
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images/T1Q44.jpg", // FIXED: Added slash
                source: "Test 1, Question 44",
                difficulty: "easy"
            },
            {
                id: 45,
                text: "You may not… \n(i) Run the engine of your vehicle unattended. \n(ii) Use your vehicle without a cap on the fuel tank. \n(iii) Spin the wheels of your vehicle when pulling off.",
                options: [
                    "Only (i) and (ii) are not allowed.",
                    "Only (ii) is not allowed.",
                    "None of the above are allowed"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/prohibited_actions.jpg",
                source: "Test 1, Question 45",
                difficulty: "medium"
            },
            {
                id: 46,
                text: "This shows you that…..",
                options: [
                    "The taking of photographs is not permitted",
                    "There is a camera monitoring the intersection at the traffic light",
                    "There is a photographic studio"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q46.jpg", // FIXED: Added slash
                source: "Test 1, Question 46",
                difficulty: "easy"
            },
            {
                id: 47,
                text: "The following control assists the driver when changing gears:",
                options: [
                    "10",
                    "9",
                    "8"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 47",
                difficulty: "easy"
            },
            {
                id: 48,
                text: "What should the driver of a motor vehicle do when following another vehicle at night?",
                options: [
                    "Flash the main beam occasionally",
                    "Dip the main beam",
                    "Make sure the main-beam is on"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/night_driving.jpg",
                source: "Test 1, Question 48",
                difficulty: "easy"
            },
            {
                id: 49,
                text: "When travelling on this secondary, you...",
                options: [
                    "Only have to stop if traffic from the left or right is approaching.",
                    "Do not have the right of way and you have to stop",
                    "Have the right of way"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q49.jpg", // FIXED: Added slash
                source: "Test 1, Question 49",
                difficulty: "medium"
            },
            {
                id: 50,
                text: "Which statement is correct?",
                options: [
                    "A driver is not allowed to drive a motor vehicle whilst under influence of alcohol",
                    "You may drive a vehicle if you have only drunk a bottle of wine",
                    "You may drive as long as you only drank beers."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/alcohol_warning.jpg",
                source: "Test 1, Question 50",
                difficulty: "easy"
            },
            {
                id: 51,
                text: "The correct identification of this sign is......",
                options: [
                    "Bus and taxi lane reservation",
                    "Bus and minibus lane reservation",
                    "Midibus and minibus lane reservation"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q51.jpg", // FIXED: Added slash
                source: "Test 1, Question 51",
                difficulty: "medium"
            },
            {
                id: 52,
                text: "When you stop on a steep incline and want to prevent the vehicle from rolling backwards, you use control(s) no.",
                options: [
                    "6 + 9",
                    "7",
                    "6 + 7"
                ],
                correctAnswer: 1,
                category: ["vehicle_controls", "safety"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 52",
                difficulty: "medium"
            },
            {
                id: 53,
                text: "This sign shows you that there is a...",
                options: [
                    "Sharp curve to the left ahead.",
                    "Obstruction on the road.",
                    "Detour to the left."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/T1Q53.jpg", // FIXED: Added slash
                source: "Test 1, Question 53",
                difficulty: "easy"
            },
            {
                id: 54,
                text: "A safe following distance is, when the vehicle in front of you suddenly stops, you could",
                options: [
                    "Swerve or stop next to it.",
                    "Swerve and pass",
                    "Stop without swerving."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/safe_distance_diagram.jpg",
                source: "Test 1, Question 54",
                difficulty: "medium"
            },
            {
                id: 55,
                text: "When the vehicle is travelling in the right hand lane, as shown in this sign, the drive must...",
                options: [
                    "Drive slower than 60 km/h",
                    "Driver faster than or drive 60 km/h",
                    "Overtake other in the right lane that are travelling slower than 60km/h"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images/T1Q55.jpg", // FIXED: Added slash
                source: "Test 1, Question 55",
                difficulty: "medium"
            },
            {
                id: 56,
                text: "The driver of a motor vehicle shall not cross a public road unless…..",
                options: [
                    "He/she looks into the rear view mirror, engages gears and accelerates so that he/she can enter the road",
                    "He/she looks and signals his/her intentions and then moves onto the roadway",
                    "The road is clear of moving traffic for a sufficient distance to allow him/her to cross the road without obstructing or endangering any traffic."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/crossing_road_safety.jpg",
                source: "Test 1, Question 56",
                difficulty: "easy"
            },
            {
                id: 57,
                text: "This sign indicates ….",
                options: [
                    "How much toll you will have to pay",
                    "Which way will all vehicles have to go",
                    "A toll road and alternative for a toll road."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images/T1Q57.jpg", // FIXED: Added slash
                source: "Test 1, Question 57",
                difficulty: "medium"
            },
            {
                id: 58,
                text: "A temporary sign ….",
                options: [
                    "Is of less consequence to the road users than permanent sign.",
                    "Need not to be taken seriously at all times of the day.",
                    "Has the same legal significance as a permanent sign"
                ],
                correctAnswer: 2,
                category: ["road_signs", "general"],
                image: "images/temporary_sign_legal.jpg",
                source: "Test 1, Question 58",
                difficulty: "easy"
            },
            {
                id: 59,
                text: "When control number 9 is used, the distance it takes the driver of a motor vehicle to stop it is…\n(i) Longer on a wet road than on a dry road. \n(ii) Longer if you travelling at a higher speed. \n(iii) Longer if it is loaded.",
                options: [
                    "(i) Only is correct",
                    "None of the above is correct",
                    "All of the above are correct"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls", "safety"],
                image: "images/T1Q11_22_64.jpg", // FIXED: Added slash
                source: "Test 1, Question 59",
                difficulty: "medium"
            },
            {
                id: 60,
                text: "This sign indicates to the driver that there ….",
                options: [
                    "Are obstructions to the road 1km ahead that affect the traffic movement.",
                    "Are obstructions in the road for km.",
                    "Are road works within 1 km."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images/T1Q60.jpg", // FIXED: Added slash
                source: "Test 1, Question 60",
                difficulty: "easy"
            },
            {
                id: 61,
                text: "What type of heavy vehicle or combination of motor vehicles are restricted to travel at a maximum speed of 80km/h?",
                options: [
                    "Any heavy motor vehicle carrying goods.",
                    "An articulated motor vehicle of which the gross combination mass of truck tractor exceeds 9000 kg",
                    "Only vehicles carrying goods which belong to the government and traffic police"
                ],
                correctAnswer: 1,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/speed_restriction_sign.jpg",
                source: "Test 1, Question 61",
                difficulty: "hard"
            },
            {
                id: 62,
                text: "This type of sign is known as ......",
                options: [
                    "A regulatory sign",
                    "A warning sign",
                    "An information sign"
                ],
                correctAnswer: 2,
                category: ["road_signs", "general"],
                image: "images/T1Q62.jpg", // FIXED: Added slash
                source: "Test 1, Question 62",
                difficulty: "easy"
            },
            {
                id: 63,
                text: "If you have a driving licence and you are driving a vehicle where should the licence document be?",
                options: [
                    "In a safe place at home and you should have a copy with you",
                    "In a safe place at home",
                    "With you in the vehicle"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road"],
                image: "images/license_document.jpg",
                source: "Test 1, Question 63",
                difficulty: "easy"
            },
            {
                id: 64,
                text: "Which controls must you use when there is a sharp turn in the road?",
                options: [
                    "3, 4, 5, 9 and 10 only",
                    "1, 3, 5, 6 and 8 only",
                    "1, 3, 4, 6, 8, 9 and 10 only"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images/T1Q11_22_64.JPG", // FIXED: Added slash
                source: "Test 1, Question 64",
                difficulty: "hard"
            }
        ],


        //DONE - MIGHT NEED TO CHECK 28. 

        // ============ TEST 2 (64 Questions) ============
        test2: [
            {
                id: 101,
                text: "When is it permissible to drive with the engine uncovered?",
                options: [
                    "The engine may be uncovered during the daytime.",
                    "The engine may be uncovered provided that it is not noisy.",
                    "The engine must be so covered that it is not a source of danger"
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/engine_cover_diagram.jpg",
                source: "Test 2, Question 1",
                difficulty: "medium"
            },
            {
                id: 102,
                text: "Where do you find this sign?",
                options: [
                    "On any public road indicating single exit lanes",
                    "On a freeway indicating dedicated exit lanes",
                    "Only in town or suburbs."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T1Q4.jpg",
                source: "Test 2, Question 2",
                difficulty: "medium"
            },
            {
                id: 103,
                text: "When you see this sign, it means … must use that portion.",
                options: [
                    "All two wheeled vehicles",
                    "Only animal drawn vehicle",
                    "Only horse drawn vehicles"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T2Q3.jpg",
                source: "Test 2, Question 3",
                difficulty: "easy"
            },
            {
                id: 104,
                text: "This sign indicates the limit of?",
                options: [
                    "The minimum mass load of all axles",
                    "The maximum mass load of all axles",
                    "An axle's mass load"
                ],
                correctAnswer: 2,
                category: ["road_signs", "heavy_vehicle_specific"],
                image: "images\T2Q4.jpg",
                source: "Test 2, Question 4",
                difficulty: "hard"
            },
            {
                id: 105,
                text: "Where may you legally stop with your vehicle?",
                options: [
                    "4 m from a tunnel",
                    "6 m from a railway crossing reserve",
                    "5 m from a pedestrian crossing"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road"],
                image: "images/stopping_distances_diagram.jpg",
                source: "Test 2, Question 5",
                difficulty: "medium"
            },
            {
                id: 106,
                text: "When driving a motor vehicle, what is a minimum safe following distance to maintain when following another vehicle?",
                options: [
                    "A distance determined by means of the two second rule.",
                    "A driver may drive as close as possible so that overtaking will be easier.",
                    "Five meter at 100km/h."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/following_distance.jpg",
                source: "Test 2, Question 6",
                difficulty: "medium"
            },
            {
                id: 107,
                text: "The driver of a motor vehicle shall not cross a public road unless…..",
                options: [
                    "He/she looks and signals his /her intentions and then moves onto the roadway",
                    "The road is clear of moving traffic for a sufficient distance to allow him/her to cross the road without obstructing or endangering any traffic.",
                    "He/she looks into the rear view mirror, engages gears and accelerates so that he/she can enter the road."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/crossing_road_safety.jpg",
                source: "Test 2, Question 7",
                difficulty: "easy"
            },
            {
                id: 108,
                text: "This sign indicates to the driver that",
                options: [
                    "Buses, midi buses and mini buses may not use this road",
                    "Any vehicle may use that road when the road is not busy",
                    "Buses, midi buses and mini buses have to use that road"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T2Q8.jpg",
                source: "Test 2, Question 8",
                difficulty: "medium"
            },
            {
                id: 109,
                text: "The use of a temporary sign implies that for some reason …..",
                options: [
                    "Circumstances on the road way are not normal.",
                    "Traffic has to move slowly.",
                    "The rules of the do not apply."
                ],
                correctAnswer: 0,
                category: ["road_signs", "general"],
                image: "images/temporary_sign.jpg",
                source: "Test 2, Question 9",
                difficulty: "easy"
            },
            {
                id: 110,
                text: "Which statement is correct?",
                options: [
                    "A heavy motor vehicle may not be used on a public road if it is fitted with a spot lamp which can emit a beam of light that can be deflected in any direction.",
                    "A heavy vehicle may be fitted with a spot lamp to warn others of road works.",
                    "A heavy motor vehicle may be fitted with a spot lamp to add an extra beam."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/spot_lamp_diagram.jpg",
                source: "Test 2, Question 10",
                difficulty: "medium"
            },
            {
                id: 111,
                text: "This sign shows you......",
                options: [
                    "Proceed left at the next intersection",
                    "Keep left",
                    "The road you may use to exit a freeway."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T2Q11.jpg",
                source: "Test 2, Question 11",
                difficulty: "easy"
            },
            {
                id: 112,
                text: "When approaching this sign, the driver knows that ...",
                options: [
                    "A lane added to the left of a two way roadway.",
                    "The people driving on the left side of the road must turn left.",
                    "Vehicles may be overtaken on the left side from there on."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T2Q12.jpg",
                source: "Test 2, Question 12",
                difficulty: "medium"
            },
            {
                id: 113,
                text: "This sign shows the driver of the vehicle that ...",
                options: [
                    "At the next intersection the driver must turn right.",
                    "The road turns to the right only.",
                    "There is an alternate route at the next intersection to the right."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T1Q24.jpg",
                source: "Test 2, Question 13",
                difficulty: "easy"
            },
            {
                id: 114,
                text: "At which side of the roadway may you drive if the roadway is wide enough without endangering other traffic?",
                options: [
                    "A driver shall drive on the left side of the roadway.",
                    "A driver may encroach or drive on the right-hand of the roadway if the car in front of is driving slowly.",
                    "A driver may drive on the right side provided there is no traffic."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road"],
                image: "images/roadway_position.jpg",
                source: "Test 2, Question 14",
                difficulty: "easy"
            },
            {
                id: 115,
                text: "When control number 9 is used, the distance it takes the driver of motor vehicle to stop it is...\n (i) Longer on wet road than on dry road. \n(ii) Longer if the vehicle is traveling at high speed. \n(iii) Longer if the vehicle is loaded.",
                options: [
                    "All of the above are correct",
                    "None of the above are correct",
                    "(i) only is correct"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls", "safety"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 15",
                difficulty: "medium",
                
            },
            {
                id: 116,
                text: "In order to draw attention, the background of temporary signs is usually .....",
                options: [
                    "White",
                    "Yellow",
                    "Red"
                ],
                correctAnswer: 1,
                category: ["road_signs", "general"],
                image: "images/temporary_sign_colors.jpg",
                source: "Test 2, Question 16",
                difficulty: "easy"
            },
            {
                id: 117,
                text: "The lights of your vehicle parked on a public road between sunset and sunrise need not kept lighted when the vehicle is parked...\n (i) 10m from a lighted street lamp. \n(ii) In a demarcated parking area. \n(iii) Next to the roadway of the road.",
                options: [
                    "Only (i) and (iii) are correct",
                    "Only (ii) and (iii) are correct",
                    "All of the above are correct"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/parking_lights_diagram.jpg",
                source: "Test 2, Question 17",
                difficulty: "hard",
                
            },
            {
                id: 118,
                text: "This signal indicates that ……..",
                options: [
                    "This lane is for fast moving traffic only.",
                    "You may drive there.",
                    "This lane is for slow moving traffic only."
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images\T2Q18.jpg",
                source: "Test 2, Question 18",
                difficulty: "medium"
            },
            {
                id: 119,
                text: "No person driving a vehicle on a public may ….",
                options: [
                    "Leave a vehicle unattended without applying its parking brake to prevent it from moving from the position in which it was left.",
                    "Leave a vehicle unattended without applying it parking brake to prevent it from moving further than 30cm from the position in which it was left",
                    "Leave a vehicle unattended without applying its service brake to prevent it from moving."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/parking_brake_requirement.jpg",
                source: "Test 2, Question 19",
                difficulty: "easy"
            },
            {
                id: 120,
                text: "When the driver sees this sign, he/she must …",
                options: [
                    "Turn left at the next road if he / she drive a delivery vehicle.",
                    "Turn left if he/she drives goods vehicle.",
                    "Turn left at the stop sign."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T2Q20.jpg",
                source: "Test 2, Question 20",
                difficulty: "easy"
            },
            {
                id: 121,
                text: "What should a driver consider when following another vehicle?",
                options: [
                    "The driver should follow at a safe distance and be able to stop the vehicle safely in an emergency situation or should the vehicle in front slow down or stop.",
                    "The driver should be able to see the rear tyres of the vehicle in front.",
                    "The driver should follow another vehicle keeping three car lengths behind."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/following_considerations.jpg",
                source: "Test 2, Question 21",
                difficulty: "medium"
            },
            {
                id: 122,
                text: "If you only have learner's license for a heavy motor vehicle … \n (i) Then there must be someone with you in the vehicle with the same driving license. \n(ii) You are not allowed to drive on a freeway. \n(iii) No passengers are allowed with you in the vehicle.",
                options: [
                    "All the above are correct",
                    "Only (i) is correct",
                    "Only (i) and (iii) are correct"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "learner_driver"],
                image: "images/learner_license_restrictions.jpg",
                source: "Test 2, Question 22",
                difficulty: "medium",
            },
            {
                id: 123,
                text: "When moving off from a stationary position at the side of the road, what is the responsibility of the driver?",
                options: [
                    "The driver must ensure that it is safe and that he/she will not interfere with traffic approaching from any direction.",
                    "The driver must join other traffic as quickly as possible",
                    "The driver must indicate his/her intention and then move off."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/moving_off_safety.jpg",
                source: "Test 2, Question 23",
                difficulty: "easy"
            },
            {
                id: 124,
                text: "A heavy vehicle must be equipped with an efficient silencer.",
                options: [
                    "Does not have to be maintained as long as it doesn't make noise",
                    "Must be so maintained that it does not case a vibration in the cab.",
                    "Must be so maintained that the exhaust gas or smoke does not leak into the driving cab or passengers' compartment of the vehicle."
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/silencer_maintenance.jpg",
                source: "Test 2, Question 24",
                difficulty: "medium"
            },
            {
                id: 125,
                text: "Whilst the vehicle is in motion the driver may…",
                options: [
                    "Hold a cell phone provided the driver keep at least one hand on the steering wheel",
                    "Type an SMS",
                    "Not hold a cell phone with any other part of the body."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/cell_phone_restriction.jpg",
                source: "Test 2, Question 25",
                difficulty: "easy"
            },
            {
                id: 126,
                text: "A temporary sign …",
                options: [
                    "Has the same legal significance as a permanent sign",
                    "Need not to be taken seriously at all times of the day.",
                    "Is of less consequences to the road users than permanent sign."
                ],
                correctAnswer: 0,
                category: ["road_signs", "general"],
                image: "images/temporary_sign_legal.jpg",
                source: "Test 2, Question 26",
                difficulty: "easy"
            },
            {
                id: 127,
                text: "When overtaking is prohibited?",
                options: [
                    "When approaching any place when passing could create hazard to traffic approaching from the opposite direction",
                    "When passing a school",
                    "When driving at night"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/no_overtaking_sign.jpg",
                source: "Test 2, Question 27",
                difficulty: "easy"
            },
            {
                id: 128,
                text: "Where a goods vehicle is temporarily stationary on the roadway of a public road it is required that the driver must...",
                options: [
                    "Display one emergency warning sign in the front and the one at the back of the vehicle",
                    "Put out a red fire extinguisher to warn traffic",
                    "Display at least one emergency warning sign at the back of the vehicle"
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/stationary_vehicle_warning.jpg",
                source: "Test 2, Question 28",
                difficulty: "medium"
            },
            {
                id: 129,
                text: "This sign warns a driver that...",
                options: [
                    "A side road junction from the right is ahead",
                    "A skew T-junction is ahead",
                    "A T-junction is ahead"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T2Q29.jpg",
                source: "Test 2, Question 29",
                difficulty: "easy"
            },
            {
                id: 130,
                text: "Which one of the following statements is correct?",
                options: [
                    "Pedal cycles are not permitted on a freeway",
                    "Racing cycles may be ridden on a freeway during the day only",
                    "Pedal cycles may only be ridden on the shoulder of the freeway."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "freeway"],
                image: "images/cycles_freeway_restriction.jpg",
                source: "Test 2, Question 30",
                difficulty: "medium"
            },
            {
                id: 131,
                text: "What action must you take when you see this sign?",
                options: [
                    "Warn drivers of cyclist ahead for the next 2km",
                    "Slow down and be on the lookout for cyclists who may be using or crossing the road for the next 2km.",
                    "You may drive behind the cyclists for the next 2km."
                ],
                correctAnswer: 1,
                category: ["road_signs", "safety"],
                image: "images\T2Q31.jpg",
                source: "Test 2, Question 31",
                difficulty: "easy"
            },
            {
                id: 132,
                text: "The following control is used to select the appropriate gear of the vehicle ...",
                options: [
                    "8",
                    "7",
                    "6"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 32",
                difficulty: "easy"
            },
            {
                id: 133,
                text: "This sign shows you that....",
                options: [
                    "The taking of photographs is not permitted",
                    "There is a photographic studio",
                    "There is a camera monitoring the intersection at the traffic light."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T1Q46.jpg",
                source: "Test 2, Question 33",
                difficulty: "easy"
            },
            {
                id: 134,
                text: "This sign shows the driver that…..",
                options: [
                    "Motor vehicles may not overtake goods vehicles.",
                    "A goods vehicle may not overtake any other vehicle",
                    "There may not be any overtaking by good vehicles"
                ],
                correctAnswer: 2,
                category: ["road_signs", "heavy_vehicle_specific"],
                image: "images\T2Q34.jpg",
                source: "Test 2, Question 34",
                difficulty: "medium"
            },
            {
                id: 135,
                text: "When intending to change direction the following controls are used….",
                options: [
                    "3 + 6 + 10",
                    "1 + 8 + 9",
                    "1 + 3 + 5"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 35",
                difficulty: "medium"
            },
            {
                id: 136,
                text: "Which controls must you use when there is a sharp turn in the road?",
                options: [
                    "1, 3, 5, 6 and 8 only",
                    "3, 4, 5, 9 and 10 only",
                    "1, 3, 4, 6, 8, 9 and 10 only"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 36",
                difficulty: "hard"
            },
            {
                id: 137,
                text: "How far may you park from the left edge of the road way outside an urban area?",
                options: [
                    "Not more than 450 mm from the edge of the roadway.",
                    "A vehicle may not be parked in the roadway unless in a parking area",
                    "Not more than 1 m from the edge of the roadway."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road"],
                image: "images/parking_distance.jpg",
                source: "Test 2, Question 37",
                difficulty: "medium"
            },
            {
                id: 138,
                text: "This sign shows to riders of motor cycles that ….",
                options: [
                    "They have preference in that part of the road.",
                    "They must use that part of the road.",
                    "There is parking for motorcycles there"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T2Q38.jpg",
                source: "Test 2, Question 38",
                difficulty: "easy"
            },
            {
                id: 139,
                text: "This road marking warns you that ……",
                options: [
                    "You will have to change lanes ahead",
                    "A railway line will be crossing the road at the same level",
                    "You may not enter this parking area"
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images\T2Q39.jpg",
                source: "Test 2, Question 39",
                difficulty: "medium"
            },
            {
                id: 140,
                text: "What type of heavy vehicle or combination of motor vehicles are restricted to travel at a maximum speed of 80km/h?",
                options: [
                    "An articulated motor vehicle of which the gross combination mass of truck tractor exceeds 9000 kg",
                    "Only vehicles carrying goods which belong to the government and traffic police",
                    "Any heavy motor vehicle carrying goods."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/speed_restriction_sign.jpg",
                source: "Test 2, Question 40",
                difficulty: "hard"
            },
            {
                id: 141,
                text: "Before this road marking one would usually find the following sign...",
                options: [
                    "A marked pedestrian crossing ahead",
                    "You must be on the lookout for cyclists",
                    "level crossing ahead"
                ],
                correctAnswer: 0,
                category: ["road_markings", "road_signs"],
                image: "images\T1Q38.jpg",
                source: "Test 2, Question 41",
                difficulty: "medium"
            },
            {
                id: 142,
                text: "This sign indicates to the driver of a vehicle that ....",
                options: [
                    "The maximum speed limit in the right hand lane is 80km per hour.",
                    "The minimum speed limit in the right hand lane is permanently 80km per hour.",
                    "The minimum speed limit in the right hand lane is temporarily 80km per hour."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T2Q42.jpg",
                source: "Test 2, Question 42",
                difficulty: "medium"
            },
            {
                id: 143,
                text: "What is the duty of a driver when refilling the fuel tank with petrol or inflammable Fuel?",
                options: [
                    "The driver may not cause or allow the engine to run whilst petrol or inflammable fuel is being transferred.",
                    "he/she may only allow the engine to run if diesel is being filled",
                    "He/she may start the engine whilst petrol or other inflammable fuel is being transferred to check if the fuel tank is full."
                ],
                correctAnswer: 0,
                category: ["safety", "heavy_vehicle_specific"],
                image: "images/fuel_refilling_safety.jpg",
                source: "Test 2, Question 43",
                difficulty: "easy"
            },
            {
                id: 144,
                text: "This sign indicates ....",
                options: [
                    "How much toll you will have to pay",
                    "Which way will all vehicles have to go",
                    "A toll road and alternative or a toll road."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T1Q57.jpg",
                source: "Test 2, Question 44",
                difficulty: "medium"
            },
            {
                id: 145,
                text: "What type of brakes must be fitted on a heavy motor vehicle?",
                options: [
                    "Service brakes, parking brakes and emergency brakes",
                    "Parking brake only",
                    "Service brakes only"
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/brake_system_diagram.jpg",
                source: "Test 2, Question 45",
                difficulty: "medium"
            },
            {
                id: 146,
                text: "Which of the following statements is correct? A silencer ....",
                options: [
                    "Need to be fitted",
                    "With a small hole is acceptable",
                    "Must be fitted to a vehicle to restrict engine noise to acceptable levels"
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/silencer_diagram.jpg",
                source: "Test 2, Question 46",
                difficulty: "medium"
            },
            {
                id: 147,
                text: "This sign indicates ….",
                options: [
                    "That all traffic must turn right",
                    "The presence of a bridge",
                    "The direction to a freeway"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T2Q47.jpg",
                source: "Test 2, Question 47",
                difficulty: "easy"
            },
            {
                id: 148,
                text: "This type of sign is known as ……",
                options: [
                    "A regulatory sign.",
                    "A warning sign",
                    "An information sign"
                ],
                correctAnswer: 2,
                category: ["road_signs", "general"],
                image: "images\T2Q48.jpg",
                source: "Test 2, Question 48",
                difficulty: "easy"
            },
            {
                id: 149,
                text: "What is the function of a clutch?",
                options: [
                    "It is used to disconnect the engine from the transmission",
                    "It is used to reduce the speed of a vehicle",
                    "It is used to freewheel down a hill."
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images/clutch_function.jpg",
                source: "Test 2, Question 49",
                difficulty: "medium"
            },
            {
                id: 150,
                text: "When the vehicle is travelling in the right hand lane, as shown in this sign, the drive must...",
                options: [
                    "Drive slower than 60 km/h",
                    "Driver faster than or drive 60 km/h",
                    "Overtake other in the right lane that are travelling slower than 60km/h"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T2Q50.jpg",
                source: "Test 2, Question 50",
                difficulty: "medium"
            },
            {
                id: 151,
                text: "This sign indicates to the driver that there ….",
                options: [
                    "Are obstructions to the road 1km ahead that affect the traffic movement.",
                    "Are obstructions in the road for km.",
                    "Are road works within 1 km."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T1Q60.jpg",
                source: "Test 2, Question 51",
                difficulty: "easy"
            },
            {
                id: 152,
                text: "What will this road sign road marking indicate to the driver?",
                options: [
                    "No overtaking is permitted",
                    "Lanes are reducing from the right",
                    "The vehicle in the right hand lane has right of way."
                ],
                correctAnswer: 2,
                category: ["road_markings"],
                image: "images\T2Q52.jpg",
                source: "Test 2, Question 52",
                difficulty: "medium"
            },
            {
                id: 153,
                text: "This road marking tell you that …",
                options: [
                    "You may never park next to the road indicated by the black arrow",
                    "You may not stop next to the road over there",
                    "The road is construction"
                ],
                correctAnswer: 0,
                category: ["road_markings"],
                image: "images\T2Q53.jpg",
                source: "Test 2, Question 53",
                difficulty: "medium"
            },
            {
                id: 154,
                text: "What is the requirement regarding noise caused by a heavy motor vehicle?",
                options: [
                    "A person may operate a vehicle causing excessive noise, but only at night",
                    "No person shall operate a vehicle on a public road in such a matter that it causes excessive noise.",
                    "A person may operate a vehicle causing excessive noise outside town."
                ],
                correctAnswer: 1,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/noise_requirement.jpg",
                source: "Test 2, Question 54",
                difficulty: "easy"
            },
            {
                id: 155,
                text: "To select a gear, you must use numbers ….",
                options: [
                    "6 and 8",
                    "5 and 8",
                    "7 and 9"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 55",
                difficulty: "easy"
            },
            {
                id: 156,
                text: "The following control is used to change the direction of the vehicle",
                options: [
                    "6",
                    "4",
                    "5"
                ],
                correctAnswer: 1,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 2, Question 56",
                difficulty: "easy"
            },
            {
                id: 157,
                text: "You may not… \n (i) Run the engine of your vehicle unattended. \n(ii) Use your vehicle without a cap on the fuel tank. \n(iii) Spin the wheels of your vehicle when pulling off.",
                options: [
                    "Only (i) and (ii) are not allowed.",
                    "Only (ii) is not allowed.",
                    "None of the above are allowed"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/prohibited_actions.jpg",
                source: "Test 2, Question 57",
                difficulty: "medium",
                
            },
            {
                id: 158,
                text: "To enable the driver to monitor the traffic situation he uses the …",
                options: [
                    "Mirrors",
                    "Speedometer",
                    "Gear lever"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls", "safety"],
                image: "images/mirrors_diagram.jpg",
                source: "Test 2, Question 58",
                difficulty: "easy"
            },
            {
                id: 159,
                text: "When the robot is red and the red arrow flashes to the left as indicated in the picture, it shows you that….",
                options: [
                    "You don't have to stop and you may just turn left.",
                    "You must stop behind the stop line and proceed left if it is safe to do so even the red light is on.",
                    "You must slow down and then turn left without yielding to other traffic."
                ],
                correctAnswer: 1,
                category: ["traffic_signals"],
                image: "images\T2Q59.jpg",
                source: "Test 2, Question 59",
                difficulty: "medium"
            },
            {
                id: 160,
                text: "The appropriate reaction to this sign is to ……",
                options: [
                    "Stop, as the road is closed",
                    "Turn around as the road ends",
                    "Slow down and prepare to stop if necessary"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T2Q60.jpg",
                source: "Test 2, Question 60",
                difficulty: "easy"
            },
            {
                id: 161,
                text: "Trailers of which the gross vehicle mass does not exceed 10000 kg …..",
                options: [
                    "Shall be fitted with yellow reflective material to the sides and the rear of the vehicle.",
                    "Shall be fitted with yellow reflective material to the sides of the vehicle only.",
                    "Are not required to fit yellow reflective to the vehicle."
                ],
                correctAnswer: 0, // unsure 
                category: ["heavy_vehicle_specific"],
                image: "images/reflective_material_diagram.jpg",
                source: "Test 2, Question 61",
                difficulty: "hard"
            },
            {
                id: 162,
                text: "When seeing this this sign the driver knows that he/she must …",
                options: [
                    "Proceed on the left lane only",
                    "Keep in the left lane only",
                    "Pass to the left of the obstacle on which the sign has been displayed"
                ],
                correctAnswer: 0, 
                category: ["road_signs"],
                image: "images\T1Q10.jpg",
                source: "Test 2, Question 62",
                difficulty: "easy"
            },
            {
                id: 163,
                text: "This sign indicates to driver that a high speed exit is …ahead?",
                options: [
                    "1km.",
                    "100 meters",
                    "10 meters."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T2Q63.jpg",
                source: "Test 2, Question 63",
                difficulty: "medium"
            },
            {
                // SIGN OR NO SIGN?
                id: 164,
                text: "When is it permissible to park in a no stopping area?",
                options: [
                    "Parking is permissible, however, only stopping is not permissible",
                    "Only if no other parking area is available",
                    "It is not permissible to park where stopping is not permitted"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road"],
                image: "images\no_stopping_area.jpg",
                source: "Test 2, Question 64",
                difficulty: "easy"
            }
            
        ],
        // DONE - MIGHT NEED TO CHANGE 161 
        // TEST 2 - RED (COLOR)

        // ============ TEST 3 (64 Questions) ============
        test3: [
            {
                id: 201,
                text: "What should the driver do before opening the door after having parked in a marked parking space next to the roadway?",
                options: [
                    "Check the appropriate blind spot",
                    "Apply the parking brake",
                    "Allow the passengers to get out"
                ],
                correctAnswer: 0,
                category: ["safety", "rules_of_the_road"],
                image: "images/blind_spot_check.jpg",
                source: "Test 3, Question 1",
                difficulty: "easy"
            },
            {
                id: 202,
                text: "In order to draw attention, the background of temporary signs is usually ......",
                options: [
                    "White",
                    "Yellow",
                    "Red"
                ],
                correctAnswer: 1,
                category: ["road_signs", "general"],
                image: "images/temporary_sign_colors.jpg",
                source: "Test 3, Question 2",
                difficulty: "easy"
            },
            {
                id: 203,
                text: "Which is the correct answer considering this sign?",
                options: [
                    "When the red man is glowing it means that pedestrians have a priority",
                    "When the green man is glowing it means that pedestrians should run across the street as fast as they can.",
                    "When the green man is glowing, pedestrians may walk across and when the red light is glowing, pedestrians may not walk across"
                ],
                correctAnswer: 2,
                category: ["road_signs", "pedestrians"],
                image: "images\T3Q3.jpg",
                source: "Test 3, Question 3",
                difficulty: "easy"
            },
            {
                id: 204,
                text: "This road marking shows you that …..",
                options: [
                    "A lane reserved for buses only",
                    "Traffic may not pass it on either side",
                    "You can pass slow moving trucks."
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images\T3Q4.jpg",
                source: "Test 3, Question 4",
                difficulty: "medium"
            },
            {
                id: 205,
                text: "Trailers of which the gross vehicle mass does not exceed 10000 kg …..",
                options: [
                    "Shall be fitted with yellow reflective material to the sides of the vehicle only.",
                    "Shall be fitted with yellow reflective material to the sides and the rear of the vehicle.",
                    "Are not required to fit yellow reflective to the vehicle."
                ],
                correctAnswer: 2, // UNSURE 
                category: ["heavy_vehicle_specific"],
                image: "images/reflective_material_diagram.jpg",
                source: "Test 3, Question 5",
                difficulty: "hard"
            },
            {
                id: 206,
                text: "What type of brakes must be fitted on a heavy motor vehicle?",
                options: [
                    "Service brakes, parking brakes and emergency brakes",
                    "Parking brake only",
                    "Service brakes only"
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/brake_system_diagram.jpg",
                source: "Test 3, Question 6",
                difficulty: "medium"
            },
            {
                id: 207,
                text: "This sign warns you that the road….",
                options: [
                    "Has many curves",
                    "Is slippery when it is wet",
                    "The surface is damaged"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T3Q7.jpg",
                source: "Test 3, Question 7",
                difficulty: "easy"
            },
            {
                id: 208,
                text: "This sign shows you that",
                options: [
                    "There is a picnic spot at the next intersection",
                    "Heavy vehicles must turn left at the next intersection",
                    "You may use this area for stopping in case of failed brakes"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q8.jpg",
                source: "Test 3, Question 8",
                difficulty: "medium"
            },
            {
                id: 209,
                text: "This signal indicates that ……",
                options: [
                    "This lane is for fast moving traffic only.",
                    "You may drive there.",
                    "This lane is for slow moving traffic only."
                ],
                correctAnswer: 1,
                category: ["road_markings"],
                image: "images\T2Q18.jpg",
                source: "Test 3, Question 9",
                difficulty: "medium"
            },
            {
                id: 210,
                text: "Your vehicle's headlights must be switched on...\n (i) At any time of the day when you cannot see persons and vehicles 150 m in front of you. \n(ii) From sunset to sunrise. \n(iii) When it rains and you cannot see vehicles 100 m in front of you.",
                options: [
                    "(ii) only is correct",
                    "(i) and (ii) only are correct",
                    "All of the above are correct"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/headlights_diagram.jpg",
                source: "Test 3, Question 10",
                difficulty: "medium",
            },
            {
                id: 211,
                text: "This road marking shows you that you must:",
                options: [
                    "Stop",
                    "Look out for school kids",
                    "Yield to all users of the road and possibly to trains"
                ],
                correctAnswer: 2,
                category: ["road_markings"],
                image: "images\T3Q11.jpg",
                source: "Test 3, Question 11",
                difficulty: "medium"
            },
            {
                id: 212,
                text: "Where do you find this sign?",
                options: [
                    "On any public road indicating single exit lanes",
                    "On a freeway indicating dedicated exit lanes",
                    "Only in town or suburbs."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T1Q4.jpg",
                source: "Test 3, Question 12",
                difficulty: "medium"
            },
            {
                id: 213,
                text: "What is the purpose of the gear lever?",
                options: [
                    "To select appropriate gear",
                    "To drive down a steep decent",
                    "To assist with braking"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images/gear_lever_diagram.jpg",
                source: "Test 3, Question 13",
                difficulty: "easy"
            },
            {
                id: 214,
                text: "When control number 9 is used, the distance it takes the driver of a motor vehicle to stop it is...\n (i) Longer on a wet road than on a dry road. \n(ii) Longer if you are travelling at a higher speed. \n(iii) Longer if it is loaded.",
                options: [
                    "None of the above is correct",
                    "All of the above are correct",
                    "(i) Only is correct"
                ],
                correctAnswer: 1,
                category: ["vehicle_controls", "safety"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 14",
                difficulty: "medium",
            },
            {
                id: 215,
                text: "What is true with regard to seat belts? \n(i) If your vehicle has seat belts in the rear, it must be worn. \n(ii) You need not wear a seat belt when reversing. \n(iii) Children younger than 14 years need not wear seat belts. \n(iv) If the front seat has a seat belt, your only passenger may not sit at the back where there is no seat belt.",
                options: [
                    "All of the above are correct",
                    "(i), (ii) and (IV) only are correct",
                    "(i) Only is correct"
                ],
                correctAnswer: 1,
                category: ["safety", "rules_of_the_road"],
                image: "images/seatbelt_diagram.jpg",
                source: "Test 3, Question 15",
                difficulty: "medium",
            },
            {
                id: 216,
                text: "This type of sign is known as ……",
                options: [
                    "A regulatory sign.",
                    "A warning sign",
                    "An information sign"
                ],
                correctAnswer: 2,
                category: ["road_signs", "general"],
                image: "images\T2Q48.jpg",
                source: "Test 3, Question 16",
                difficulty: "easy"
            },
            {
                id: 217,
                text: "What type of requirement is compulsory regarding triangles on motor vehicles?",
                options: [
                    "Every heavy motor vehicle with GVM exceeding 3500kg must carry emergency warning signs (triangles).",
                    "Only vehicles carrying passengers for reward must carry triangles",
                    "Triangles are not compulsory."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/warning_triangles_requirement.jpg",
                source: "Test 3, Question 17",
                difficulty: "medium"
            },
            {
                id: 218,
                text: "Which statement is true?",
                options: [
                    "A heavy vehicle maybe used on public road with an ineffective fuel cap, as long as the driver will not be travelling fast",
                    "A heavy vehicle may be used on a public road with an ineffective fuel cap if the tank is no full and the opening is closed with a rag.",
                    "A heavy motor vehicle may not be used on a public road if the fuel tank is not fitted with a fuel cap."
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/fuel_cap_requirement.jpg",
                source: "Test 3, Question 18",
                difficulty: "medium"
            },
            {
                id: 219,
                text: "When seeing this sign the driver is informed that",
                options: [
                    "There are no cellphone reception for 500 meters",
                    "There is an emergency phone 500 meters ahead in the road",
                    "There is a public pay phone ahead"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T3Q19.jpg",
                source: "Test 3, Question 19",
                difficulty: "easy"
            },
            {
                id: 220,
                text: "This signal has the same significance as",
                options: [
                    "Cul-de-sec sign",
                    "Yield sign",
                    "Stop sign"
                ],
                correctAnswer: 2,
                category: ["traffic_signals", "road_signs"],
                image: "images\T2Q59.jpg",
                source: "Test 3, Question 20",
                difficulty: "easy"
            },
            {
                id: 221,
                text: "At an intersection...",
                options: [
                    "Pedestrians, who are already crossing the road when the red man signal starts showing, have the right of way.",
                    "You can pass another vehicle waiting to turn right on its left side by going off the road.",
                    "You can stop in it to off load passengers."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "pedestrians"],
                image: "images/intersection_right_of_way.jpg",
                source: "Test 3, Question 21",
                difficulty: "medium"
            },
            {
                id: 222,
                text: "When may a person or animal sit or stand on a roof or running board of a vehicle.",
                options: [
                    "No person or animal may occupy the roof, running board or any other place on top of a vehicle whilst it is in motion.",
                    "Only animals may be carried on the roof of a vehicle",
                    "Only when there is no space inside the vehicle"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/roof_occupation_restriction.jpg",
                source: "Test 3, Question 22",
                difficulty: "easy"
            },
            {
                id: 223,
                text: "This sign shows to drivers that ...",
                options: [
                    "They must use that part of the road",
                    "That part of the road is reserved for pedal cyclists",
                    "There is parking for cyclists there."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T3Q23.jpg",
                source: "Test 3, Question 23",
                difficulty: "easy"
            },
            {
                id: 224,
                text: "This sign indicates to the driver that...",
                options: [
                    "One lane is splitting into a dual lane",
                    "Lanes are meeting",
                    "There is a one-way traffic ahead"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T3Q24.jpg",
                source: "Test 3, Question 24",
                difficulty: "medium"
            },
            {
                id: 225,
                text: "You may pass another vehicle on its left-hand side if it: \n(i) Indicates that it is going to turn right \n(ii) Drives on the right-hand side of a road with a shoulder where you can pass. \n(iii) Drives in a town in the right-hand lane with two lanes in the same direction.",
                options: [
                    "(i) and (iii) only are correct.",
                    "All of the above are correct.",
                    "(i) only is correct"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road"],
                image: "images/passing_left_diagram.jpg",
                source: "Test 3, Question 25",
                difficulty: "medium",
            },
            {
                id: 226,
                text: "Any person under influence of intoxicating liquor or a drug ...",
                options: [
                    "May occupy the driver of a motor vehicle of which the engine is running as long the vehicle is stationery.",
                    "May sleep in the driver seat of a motor vehicle while the engine is running",
                    "May not occupy the driver's seat of a motor vehicle of which the engine is running."
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "safety"],
                image: "images/intoxicated_driver_restriction.jpg",
                source: "Test 3, Question 26",
                difficulty: "easy"
            },
            {
                id: 227,
                text: "This sign indicates to the driver of a vehicle that...",
                options: [
                    "The roadway to the right is not a through road.",
                    "You are not allowed to turn right there.",
                    "Only residents may turn right"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T3Q27.jpg",
                source: "Test 3, Question 27",
                difficulty: "medium"
            },
            {
                id: 228,
                text: "What does this sign show you? \n(i) You may not turn left ahead. \n(ii) You may not turn there \n(iii) There is a none-way to the right ahead.",
                options: [
                    "(i) Only is correct.",
                    "(ii) and (iii) only are correct.",
                    "(i) And (iii) only is correct."
                ],
                correctAnswer: 0, 
                category: ["road_signs"],
                image: "images\T3Q28.jpg",
                source: "Test 3, Question 28",
                difficulty: "medium",
                
            },
            {
                id: 229,
                text: "This road marking warns that ...",
                options: [
                    "No overtaking is allowed",
                    "The right lane is one-way",
                    "The right lane is a reversible lane."
                ],
                correctAnswer: 2,
                category: ["road_markings"],
                image: "images\T3Q29.jpg",
                source: "Test 3, Question 29",
                difficulty: "hard"
            },
            {
                id: 230,
                text: "Control no.6 is the ...",
                options: [
                    "Gear lever",
                    "Parking brake",
                    "Clutch pedal"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 30",
                difficulty: "easy"
            },
            {
                id: 231,
                text: "Which control on the sketch, is used to disconnect the engine from the transmission?",
                options: [
                    "8",
                    "9",
                    "10"
                ],
                correctAnswer: 0,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 31",
                difficulty: "easy"
            },
            {
                id: 232,
                text: "This sign shows you that if your vehicle has a GVM of:",
                options: [
                    "10tonne you must drive there at all times",
                    "12tonne you must drive there at all times",
                    "10tonne you can drive there whenever you want."
                ],
                correctAnswer: 1,
                category: ["road_signs", "heavy_vehicle_specific"],
                image: "images\T3Q32.jpg",
                source: "Test 3, Question 32",
                difficulty: "medium"
            },
            {
                id: 233,
                text: "What does the sign stand for?",
                options: [
                    "Abnormal vehicles only",
                    "Ambulance only",
                    "Agricultural vehicles only"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T3Q33.jpg",
                source: "Test 3, Question 33",
                difficulty: "easy"
            },
            {
                id: 234,
                text: "When moving off from a stationary position at the side of the road, what is the responsibility of the driver?",
                options: [
                    "The driver must ensure that it is safe and that he/she will not interfere with traffic approaching from any direction.",
                    "The driver must join other traffic as quickly as possible",
                    "The driver must indicate his/her intention and then move off."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/moving_off_safety.jpg",
                source: "Test 3, Question 34",
                difficulty: "easy"
            },
            {
                id: 235,
                text: "When is it required to give driving signals?",
                options: [
                    "When the driver intends to stop or turn to the left or right a visible signal must be given",
                    "Only when turning right",
                    "Signals are only necessary at night."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road"],
                image: "images/driving_signals.jpg",
                source: "Test 3, Question 35",
                difficulty: "easy"
            },
            {
                id: 236,
                text: "When is it permissible to drive with the engine uncovered?",
                options: [
                    "The engine may be uncovered during the daytime",
                    "The engine may be uncovered provided that is not noisy",
                    "The engine must be so covered that it is not a source of danger"
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/engine_cover_diagram.jpg",
                source: "Test 3, Question 36",
                difficulty: "medium"
            },
            {
                id: 237,
                text: "When you see this sign, it means ... must use that portion.",
                options: [
                    "All two wheeled vehicles",
                    "Only animal drawn vehicle",
                    "Only horse drawn vehicles"
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T2Q3.jpg",
                source: "Test 3, Question 37",
                difficulty: "easy"
            },
            {
                id: 238,
                text: "What is the purpose of this sign?",
                options: [
                    "Only vehicles with special permission must drive straight on.",
                    "To indicate that you must proceed straight only.",
                    "To indicate that there is a one way carriage way to the left."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q38.jpg",
                source: "Test 3, Question 38",
                difficulty: "easy"
            },
            {
                id: 239,
                text: "This sign indicates to the driver that there ....",
                options: [
                    "Are road works within 1 km.",
                    "Are obstructions in the road for km.",
                    "Are obstructions to the road 1km ahead that affect the traffic movement."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q39.jpg",
                source: "Test 3, Question 39",
                difficulty: "easy"
            },
            {
                id: 240,
                text: "The headlamps, rear lamps and number plate lamps must be kept lighted switched on .....",
                options: [
                    "between sunset and sunrise",
                    "during peak hours",
                    "at All times"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/lighting_requirements.jpg",
                source: "Test 3, Question 40",
                difficulty: "easy"
            },
            {
                id: 241,
                text: "If you only have learner's license for a heavy motor vehicle ...\n(i) Then there must be someone with you in the vehicle with the same driving license. \n(ii) You are not allowed to drive on a freeway. \n(iii) No passengers are allowed with you in the vehicle.",
                options: [
                    "All the above are correct",
                    "Only (i) is correct",
                    "Only (i) and (iii) are correct"
                ],
                correctAnswer: 2,
                category: ["rules_of_the_road", "learner_driver"],
                image: "images/learner_license_restrictions.jpg",
                source: "Test 3, Question 41",
                difficulty: "medium",
            },
            {
                id: 242,
                text: "Number... is not found in an automatic vehicle.",
                options: [
                    "2",
                    "6",
                    "8"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 42",
                difficulty: "medium"
            },
            {
                id: 243,
                text: "Which controls must you use when there is a sharp turn in the road?",
                options: [
                    "1, 3, 5, 6 and 8 only",
                    "3, 4, 5, 9 and 10 only",
                    "1, 3, 4, 6, 8, 9 and 10 only"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 43",
                difficulty: "hard"
            },
            {
                id: 244,
                text: "What type of heavy vehicle or combination of motor vehicles are restricted to travel at a maximum speed of 80km/h?",
                options: [
                    "Any heavy motor vehicle carrying goods.",
                    "Only vehicles carrying goods which belong to the government and traffic police",
                    "An articulated motor vehicle of which the gross combination mass of truck tractor exceeds 9000 kg"
                ],
                correctAnswer: 2,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/speed_restriction_sign.jpg",
                source: "Test 3, Question 44",
                difficulty: "hard"
            },
            {
                id: 245,
                text: "Which statement is true?",
                options: [
                    "No person shall operate a vehicle on a public road in such a matter that it causes excessive noise.",
                    "A person may only drive a motor vehicle in such a way it causes excessive noise in an urban area.",
                    "A person may only drive a motor vehicle in such a way that it causes excessive noise outside built up area."
                ],
                correctAnswer: 0,
                category: ["heavy_vehicle_specific", "rules_of_the_road"],
                image: "images/noise_requirement.jpg",
                source: "Test 3, Question 45",
                difficulty: "easy"
            },
            {
                id: 246,
                text: "The use of a temporary sign implies that for some reason …..",
                options: [
                    "Circumstances on the road way are not normal.",
                    "Traffic has to move slowly.",
                    "The rules of the do not apply."
                ],
                correctAnswer: 0,
                category: ["road_signs", "general"],
                image: "images/temporary_sign.jpg",
                source: "Test 3, Question 46",
                difficulty: "easy"
            },
            {
                id: 247,
                text: "This sign shows the road user that…..",
                options: [
                    "There is an exit to the right",
                    "The road is splitting",
                    "The two lanes are merging"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q47.jpg",
                source: "Test 3, Question 47",
                difficulty: "easy"
            },
            {
                id: 248,
                text: "This sign indicates to the driver of a vehicle that …",
                options: [
                    "The maximum speed limit in the right hand lane is 80km per hour.",
                    "The minimum speed limit in the right hand lane is permanently 80km per hour.",
                    "The minimum speed limit in the right hand lane is temporarily 80km per hour."
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T1Q6.jpg",
                source: "Test 3, Question 48",
                difficulty: "medium"
            },
            {
                id: 249,
                text: "This sign indicates to driver that a high speed exit is …ahead?",
                options: [
                    "200 meters.",
                    "2 km.",
                    "20 meters."
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T3Q49.jpg",
                source: "Test 3, Question 49",
                difficulty: "medium"
            },
            {
                id: 250,
                text: "No person shall...",
                options: [
                    "Be on foot while waiting for a taxi",
                    "Be on a freeway on foot under normal circumstances.",
                    "Be on foot while hitch hiking"
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "freeway"],
                image: "images/pedestrian_freeway_restriction.jpg",
                source: "Test 3, Question 50",
                difficulty: "easy"
            },
            {
                id: 251,
                text: "To select a gear, you must use numbers…",
                options: [
                    "7 & 9.",
                    "5 & 8.",
                    "6 & 8."
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 51",
                difficulty: "easy"
            },
            {
                id: 252,
                text: "Which control is used when it is raining?",
                options: [
                    "8",
                    "5",
                    "2"
                ],
                correctAnswer: 2,
                category: ["vehicle_controls"],
                image: "images\T1Q11_22_64.jpg",
                source: "Test 3, Question 52",
                difficulty: "easy"
            },
            {
                id: 253,
                text: "This sign shows the driver of the vehicle that …",
                options: [
                    "The road turns to the right only.",
                    "There is an alternative route at the next intersection to the right.",
                    "At the next intersection the driver must turn right."
                ],
                correctAnswer: 1,
                category: ["road_signs"],
                image: "images\T1Q24.jpg",
                source: "Test 3, Question 53",
                difficulty: "easy"
            },
            {
                id: 254,
                text: "This sign indicates to the driver of the vehicle that……",
                options: [
                    "There are heavy vehicles entering the road from the left",
                    "She/he is entering a highway",
                    "Two additional lanes are added to the road, without reduction in the total number of lanes"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q54.jpg",
                source: "Test 3, Question 54",
                difficulty: "medium"
            },
            {
                id: 255,
                text: "The driver of a motor vehicle shall not cross a public road unless……",
                options: [
                    "He/she looks and signals his /her intentions and then moves onto the roadway",
                    "The road is clear of moving traffic for a sufficient distance to allow him/her to cross the road without obstructing or endangering any traffic.",
                    "He/she looks into the rear view mirror, engages gears and accelerates so that he/she can enter the road."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/crossing_road_safety.jpg",
                source: "Test 3, Question 55",
                difficulty: "easy"
            },
            {
                id: 256,
                text: "What are the requirements for exhaust silencers?",
                options: [
                    "Exhaust silencers must be professionally checked once a year",
                    "Driver must ensure that no gas or smoke leaks in to the cab or passenger compartment of the vehicle",
                    "The exhaust silencer must not allow the gas or smoke to be emitted to the right rear of the vehicle."
                ],
                correctAnswer: 1,
                category: ["heavy_vehicle_specific", "safety"],
                image: "images/exhaust_silencer_requirements.jpg",
                source: "Test 3, Question 56",
                difficulty: "medium"
            },
            {
                id: 257,
                text: "What is the duty of a driver regarding pedestrians crossing within a pedestrians crossing within a pedestrian crossing?",
                options: [
                    "A driver must yield right of way to a pedestrian within a pedestrian crossing",
                    "A driver must yield to all pedestrians wishing to cross or enter a public",
                    "A driver must only stop for a pedestrian wishing to enter the roadway at a pedestrian"
                ],
                correctAnswer: 0,
                category: ["pedestrians", "rules_of_the_road"],
                image: "images/pedestrian_crossing_duty.jpg",
                source: "Test 3, Question 57",
                difficulty: "easy"
            },
            {
                id: 258,
                text: "What is the function of the line WM2?",
                options: [
                    "it's a dividing line",
                    "It warns the driver to slow down",
                    "It tells the driver that the road will be splitting."
                ],
                correctAnswer: 0,
                category: ["road_markings"],
                image: "images\T3Q58.jpg",
                source: "Test 3, Question 58",
                difficulty: "hard"
            },
            {
                id: 259,
                text: "This sign tells road users that....",
                options: [
                    "A portion of the road is temporary closed to traffic",
                    "The road is closed to traffic permanently",
                    "They are approaching a temporary dead end"
                ],
                correctAnswer: 0,
                category: ["road_signs"],
                image: "images\T3Q59.jpg",
                source: "Test 3, Question 59",
                difficulty: "medium"
            },
            {
                id: 260,
                text: "What is the maximum permissible blood alcohol level for a professional driver?",
                options: [
                    "0.02 grams of alcohol per 100ml of blood",
                    "0.05 grams of alcohol per 100ml of blood",
                    "0.08 grams of alcohol per 100ml of blood"
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road", "safety"],
                image: "images/blood_alcohol_level.jpg",
                source: "Test 3, Question 60",
                difficulty: "medium"
            },
            {
                id: 261,
                text: "This sign shows you that .....",
                options: [
                    "A route to the city hall",
                    "A road block ahead",
                    "A sequence of turn offs to various centers"
                ],
                correctAnswer: 2,
                category: ["road_signs"],
                image: "images\T3Q61.jpg",
                source: "Test 3, Question 61",
                difficulty: "hard"
            },
            {
                id: 262,
                text: "When must the parking lamps of a vehicle be switched on when you park it?",
                options: [
                    "When visibility is poor",
                    "After sunset and when parked more than 12m from a lighted street lamp",
                    "When driving in mist or fog."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/parking_lamps_requirement.jpg",
                source: "Test 3, Question 62",
                difficulty: "medium"
            },
            {
                id: 263,
                text: "At which side of the roadway may you drive if the roadway is wide enough without endangering other traffic?",
                options: [
                    "A driver shall drive on the left side of the roadway.",
                    "A driver may encroach or drive on the right-hand of the roadway if the car in front of is driving slowly.",
                    "A driver may drive on the right side provided there is no traffic."
                ],
                correctAnswer: 0,
                category: ["rules_of_the_road"],
                image: "images/roadway_position.jpg",
                source: "Test 3, Question 63",
                difficulty: "easy"
            },
            {
                id: 264,
                text: "When you drive...",
                options: [
                    "You must have two hands on the steering wheel.",
                    "Your vision of the road and the traffic must be unobstructed.",
                    "You must wear shoes with rubber soles."
                ],
                correctAnswer: 1,
                category: ["rules_of_the_road", "safety"],
                image: "images/driving_requirements.jpg",
                source: "Test 3, Question 64",
                difficulty: "easy"
            }
            
        ]
    },

    //DONE - MIGHT NEED TO CHECK Q5
    // TEST 3 - GREEN (COLORS)

    // ===== HELPER FUNCTIONS =====
    helpers: {
        /**
         * Get all questions for a specific test
         */
        getTestQuestions: function(testName) {
            return this.questions[testName] || [];
        },

        /**
         * Get total number of questions across all tests
         */
        getTotalQuestions: function() {
            let total = 0;
            for (const test in this.questions) {
                total += this.questions[test].length;
            }
            return total;
        },

        /**
         * Get test statistics
         */
                getStatistics: function() {
            const stats = {
                totalTests: Object.keys(this.questions).length,
                totalQuestions: this.getTotalQuestions(),
                byTest: {},
                byCategory: {},
                byDifficulty: {
                    easy: 0,
                    medium: 0,
                    hard: 0
                }
            };
            
            // Calculate statistics for each test
            for (const testName in this.questions) {
                if (!this.questions.hasOwnProperty(testName)) continue;
                
                const testQuestions = this.questions[testName];
                stats.byTest[testName] = {
                    count: testQuestions.length,
                    categories: {},
                    difficulties: {
                        easy: 0,
                        medium: 0,
                        hard: 0
                    }
                };
                
                // Count categories and difficulties for this test
                if (Array.isArray(testQuestions)) {
                    testQuestions.forEach(question => {
                        // Count categories
                        if (question.category && Array.isArray(question.category)) {
                            question.category.forEach(cat => {
                                if (!stats.byCategory[cat]) {
                                    stats.byCategory[cat] = 0;
                                }
                                stats.byCategory[cat]++;
                                
                                if (!stats.byTest[testName].categories[cat]) {
                                    stats.byTest[testName].categories[cat] = 0;
                                }
                                stats.byTest[testName].categories[cat]++;
                            });
                        }
                        
                        // Count difficulties
                        if (question.difficulty) {
                            if (stats.byDifficulty[question.difficulty] !== undefined) {
                                stats.byDifficulty[question.difficulty]++;
                                stats.byTest[testName].difficulties[question.difficulty]++;
                            }
                        }
                    });
                }
            }
            
            return stats;
        },
        /**
         * Validate test structure
         */
        validateTests: function() {
            const errors = [];
            const warnings = [];
            
            for (const testName in this.questions) {
                const testQuestions = this.questions[testName];
                
                // Check test has questions
                if (!testQuestions || testQuestions.length === 0) {
                    errors.push(`Test "${testName}" has no questions`);
                    continue;
                }
                
                // Check each question
                testQuestions.forEach((question, index) => {
                    if (!question.id) errors.push(`${testName} question ${index + 1}: Missing ID`);
                    if (!question.text || question.text.trim() === '') errors.push(`${testName} question ${index + 1}: Missing text`);
                    if (!question.options || question.options.length !== 3) errors.push(`${testName} question ${index + 1}: Must have exactly 3 options`);
                    if (question.correctAnswer < 0 || question.correctAnswer > 2) errors.push(`${testName} question ${index + 1}: Invalid correct answer index`);
                    if (!question.category || question.category.length === 0) warnings.push(`${testName} question ${index + 1}: No categories specified`);
                    if (!question.source) warnings.push(`${testName} question ${index + 1}: No source specified`);
                });
            }
            
            return {
                isValid: errors.length === 0,
                errors: errors,
                warnings: warnings,
                testCount: Object.keys(this.questions).length,
                questionCount: this.getTotalQuestions()
            };
        },

        /**
         * Get next available question ID for a test
         */
        getNextQuestionId: function(testName) {
            const testQuestions = this.questions[testName];
            if (!testQuestions || testQuestions.length === 0) {
                // Start IDs based on test number
                switch(testName) {
                    case 'test1': return 1;
                    case 'test2': return 101;
                    case 'test3': return 201;
                    default: return 1;
                }
            }
            
            // Find highest ID
            let maxId = 0;
            testQuestions.forEach(q => {
                if (q.id > maxId) maxId = q.id;
            });
            
            return maxId + 1;
        },

        /**
         * Add a new question to a test
         */
        addQuestion: function(testName, questionData) {
            if (!this.questions[testName]) {
                this.questions[testName] = [];
            }
            
            // Generate ID if not provided
            if (!questionData.id) {
                questionData.id = this.getNextQuestionId(testName);
            }
            
            this.questions[testName].push(questionData);
            return questionData.id;
        },

        /**
         * Search questions across all tests
         */
        searchQuestions: function(searchTerm) {
            const results = [];
            const term = searchTerm.toLowerCase();
            
            for (const testName in this.questions) {
                this.questions[testName].forEach(question => {
                    if (question.text.toLowerCase().includes(term) ||
                        question.options.some(opt => opt.toLowerCase().includes(term)) ||
                        (question.category && question.category.some(cat => cat.toLowerCase().includes(term)))) {
                        results.push({
                            test: testName,
                            question: question
                        });
                    }
                });
            }
            
            return results;
        },

        /**
         * Get all unique categories across all tests
         */
        getAllCategories: function() {
            const categories = new Set();
            
            for (const testName in this.questions) {
                this.questions[testName].forEach(question => {
                    if (question.category) {
                        question.category.forEach(cat => categories.add(cat));
                    }
                });
            }
            
            return Array.from(categories).sort();
        }
    }
};

// ===== INITIALIZATION =====
(function init() {
    // Calculate and log statistics
    const stats = drivingQuestions.helpers.getStatistics();
    const validation = drivingQuestions.helpers.validateTests();
    
    console.log(`HMV Test Series Database Initialized`);
    console.log(`Tests: ${stats.totalTests} (Test 1: ${stats.byTest.test1?.count || 0}, Test 2: ${stats.byTest.test2?.count || 0}, Test 3: ${stats.byTest.test3?.count || 0})`);
    console.log(`Total Questions: ${stats.totalQuestions}`);
    
    if (validation.errors.length > 0) {
        console.warn(`Database has ${validation.errors.length} error(s):`);
        validation.errors.forEach(error => console.warn(`  - ${error}`));
    }
    
    if (validation.warnings.length > 0) {
        console.info(`Database has ${validation.warnings.length} warning(s):`);
        validation.warnings.forEach(warning => console.info(`  - ${warning}`));
    }
    
    if (validation.isValid) {
        console.log('Database validation: PASSED');
    } else {
        console.error('Database validation: FAILED');
    }
    
    // Log categories
    const categories = drivingQuestions.helpers.getAllCategories();
    console.log(`Categories: ${categories.join(', ')}`);
})();

// ===== EXPORTS =====
// For Node.js compatibility
if (typeof module !== 'undefined' && module.exports) {
    module.exports = drivingQuestions;
}

// For browser global access
if (typeof window !== 'undefined') {
    window.drivingQuestions = drivingQuestions;
}
/**
 * ============================================================
 * SPACE MUSEUM — DATA LAYER (spaceData.js)
 * All timeline events, quiz questions, AI knowledge, achievements
 * ============================================================
 */

// ============================================================
// TIMELINE EVENTS
// ============================================================
const TIMELINE_EVENTS = [
  {
    id: "galileo-telescope",
    year: 1609,
    title: "Galileo Improves the Telescope",
    category: "Discovery",
    tags: ["telescope", "astronomy", "galileo", "optics"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_-_Justus_Sustermans_1636.jpg/800px-Galileo_Galilei_%281564-1642%29_-_Justus_Sustermans_1636.jpg",
    icon: "🔭",
    description: "Galileo Galilei dramatically improved the Dutch spyglass in 1609, creating a telescope capable of 30× magnification. Turning his device toward the heavens, he discovered the moons of Jupiter, the phases of Venus, sunspots, and the craters of the Moon. His observations provided the first concrete observational evidence supporting the Copernican heliocentric model of the solar system, triggering a scientific revolution.",
    importance: "Galileo's telescope observations fundamentally changed humanity's understanding of the cosmos and our place within it. His work laid the foundation for modern observational astronomy.",
    facts: [
      "Galileo's telescope magnified objects up to 30 times",
      "He discovered four of Jupiter's moons, now called the Galilean moons",
      "He observed the phases of Venus, proving it orbits the Sun",
      "His book 'Sidereus Nuncius' (Starry Messenger) published his findings in 1610",
      "He was later placed under house arrest by the Inquisition for his heliocentric views"
    ],
    stats: { magnification: "30×", moonsDiscovered: 4, booksPublished: 3 },
    color: "#4ecdc4"
  },
  {
    id: "newton-principia",
    year: 1687,
    title: "Newton Publishes Principia Mathematica",
    category: "Science",
    tags: ["newton", "gravity", "physics", "mathematics", "principia"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Portrait_of_Sir_Isaac_Newton%2C_1689.jpg/800px-Portrait_of_Sir_Isaac_Newton%2C_1689.jpg",
    icon: "📐",
    description: "Isaac Newton published 'Philosophiæ Naturalis Principia Mathematica' in 1687, a three-volume work that formulated the laws of motion and universal gravitation. Newton demonstrated that the same force governing a falling apple also controls the motion of planets, comets, and moons — a unified theory that would guide space exploration for over 300 years.",
    importance: "Newton's laws of motion and universal gravitation provided the mathematical framework for understanding orbital mechanics. Every rocket trajectory, satellite orbit, and spacecraft mission is calculated using Newtonian mechanics.",
    facts: [
      "The Principia was written in Latin and took 18 months to complete",
      "Newton developed calculus to solve the orbital equations",
      "The work was funded by astronomer Edmond Halley",
      "Newton's three laws of motion remain fundamental to physics today",
      "His law of gravitation was only superseded by Einstein's General Relativity in 1915"
    ],
    stats: { volumes: 3, yearsToWrite: 1.5, lawsOfMotion: 3 },
    color: "#a8e6cf"
  },
  {
    id: "goddard-rocket",
    year: 1926,
    title: "Goddard's First Liquid-Fueled Rocket",
    category: "Technology",
    tags: ["goddard", "rocket", "liquid fuel", "propulsion"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Robert_Goddard_-_GPN-2002-000131.jpg/800px-Robert_Goddard_-_GPN-2002-000131.jpg",
    icon: "🚀",
    description: "On March 16, 1926, Robert H. Goddard launched the world's first liquid-fueled rocket from a farm in Auburn, Massachusetts. The rocket, nicknamed 'Nell,' reached a height of 12.5 meters and flew for 2.5 seconds. Though modest in scale, this achievement proved that liquid propellants could power rockets — the fundamental technology behind every subsequent spacecraft.",
    importance: "Goddard's liquid-fueled rocket was the technological breakthrough that made space travel possible. Liquid fuels can be throttled, shut down, and produce far more energy per kilogram than solid fuels.",
    facts: [
      "The rocket was only 3.4 meters (10 feet) tall",
      "It used liquid oxygen and gasoline as propellants",
      "The flight lasted only 2.5 seconds",
      "Goddard held 214 patents related to rockets and jet propulsion",
      "NASA's Goddard Space Flight Center is named in his honor"
    ],
    stats: { height: "12.5m", duration: "2.5s", speed: "97 km/h" },
    color: "#ff6b6b"
  },
  {
    id: "v2-rocket",
    year: 1942,
    title: "V-2 Rocket — First Object in Space",
    category: "Technology",
    tags: ["v2", "germany", "rocket", "wernher von braun", "world war II"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/V2_rocket_in_Peenemunde_museum.jpg/800px-V2_rocket_in_Peenemunde_museum.jpg",
    icon: "⚡",
    description: "On October 3, 1942, the German A-4 rocket (later designated V-2) became the first man-made object to reach space, achieving an altitude of 84.5 km during a test launch at Peenemünde. Developed under Wernher von Braun, the V-2 was the world's first long-range ballistic missile and the first rocket to demonstrate that human-made objects could escape Earth's lower atmosphere.",
    importance: "Despite its origins as a weapon of war, the V-2 established the foundational technologies for post-war rocketry. Many V-2 engineers, led by Wernher von Braun, later worked for NASA and designed the Saturn V rocket.",
    facts: [
      "The V-2 reached an altitude of 84.5 km — crossing the Kármán line at 100 km came later",
      "It was the first ballistic missile to be used in combat",
      "Over 3,000 V-2 missiles were launched against Allied cities",
      "Wernher von Braun, its chief designer, later led the Apollo program",
      "The V-2 was 14 meters tall and weighed 12.5 tonnes"
    ],
    stats: { altitude: "84.5 km", range: "320 km", speed: "5,760 km/h" },
    color: "#ffd93d"
  },
  {
    id: "sputnik-1",
    year: 1957,
    title: "Sputnik 1 — First Artificial Satellite",
    category: "Milestone",
    tags: ["sputnik", "soviet union", "satellite", "space race", "USSR"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Sputnik_asm.jpg/800px-Sputnik_asm.jpg",
    icon: "🛸",
    description: "On October 4, 1957, the Soviet Union launched Sputnik 1, the first artificial satellite to orbit Earth. A polished metal sphere 58 cm in diameter weighing 83.6 kg, Sputnik broadcast a simple radio beep that could be heard by amateur radio operators worldwide. Its launch shocked the Western world, ignited the Space Race, and proved that orbital spaceflight was achievable.",
    importance: "Sputnik 1 marked the dawn of the Space Age. It proved that an artificial satellite could orbit Earth, terrified Western governments, and directly led to the creation of NASA and massive investment in science education.",
    facts: [
      "Sputnik orbited Earth every 96.2 minutes",
      "It transmitted radio signals on 20.005 and 40.002 MHz",
      "The satellite burned up upon re-entry on January 4, 1958, after 3 months",
      "Its launch directly led to the creation of NASA in 1958",
      "The word 'Sputnik' means 'fellow traveler' in Russian"
    ],
    stats: { diameter: "58 cm", weight: "83.6 kg", orbitPeriod: "96.2 min", altitude: "215–939 km" },
    color: "#c9d6ff"
  },
  {
    id: "laika",
    year: 1957,
    title: "Laika — First Animal in Orbit",
    category: "Milestone",
    tags: ["laika", "dog", "sputnik 2", "soviet union", "animal"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Laika_-_Stamps_of_Azerbaijan%2C_1995-353.jpg/800px-Laika_-_Stamps_of_Azerbaijan%2C_1995-353.jpg",
    icon: "🐾",
    description: "On November 3, 1957, the Soviet Union launched Sputnik 2 carrying Laika, a stray dog from Moscow streets, making her the first living creature to orbit Earth. Laika survived the launch but died within hours from overheating. Despite the tragic outcome, Laika's mission proved that living organisms could survive the rigors of launch and weightlessness.",
    importance: "Laika's mission was critical to understanding how living organisms respond to spaceflight. The biomedical data gathered informed the design of life support systems for future human spaceflights.",
    facts: [
      "Laika was a mixed-breed stray dog selected for her calm temperament",
      "Sputnik 2 was built in less than 4 weeks after Sputnik 1",
      "There was never a plan to return Laika — the mission was one-way",
      "The Soviet Union initially claimed she survived 7 days, but she died within hours",
      "Laika is commemorated with a statue at the Institute of Military Medicine in Moscow"
    ],
    stats: { orbitDate: "Nov 3, 1957", capsuleWeight: "508 kg", orbits: 2570 },
    color: "#b8a9c9"
  },
  {
    id: "nasa-founded",
    year: 1958,
    title: "NASA Founded",
    category: "Organization",
    tags: ["NASA", "space agency", "United States", "Eisenhower"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/NASA_logo.svg/800px-NASA_logo.svg.png",
    icon: "🏛️",
    description: "The National Aeronautics and Space Administration (NASA) was established on October 1, 1958, by President Dwight D. Eisenhower in response to the Soviet launch of Sputnik. NASA absorbed the earlier National Advisory Committee for Aeronautics (NACA) and quickly became the United States' primary civilian space agency, overseeing Mercury, Gemini, Apollo, and countless subsequent programs.",
    importance: "NASA's creation consolidated American space efforts and provided the organizational structure that would achieve the Moon landing in just 11 years. It remains the world's leading space exploration agency.",
    facts: [
      "NASA was created by the National Aeronautics and Space Act of 1958",
      "It absorbed NACA, which had existed since 1915",
      "NASA's first administrator was T. Keith Glennan",
      "The agency started with 8,000 employees and $100 million budget",
      "NASA's annual budget peaked at 4.4% of the federal budget in 1966"
    ],
    stats: { founded: "Oct 1, 1958", initialBudget: "$100M", initialStaff: 8000, centers: 10 },
    color: "#0b3d91"
  },
  {
    id: "gagarin",
    year: 1961,
    title: "Yuri Gagarin — First Human in Space",
    category: "Milestone",
    tags: ["gagarin", "soviet union", "vostok 1", "first human", "cosmonaut"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Gagarin_in_Sweden.jpg/800px-Gagarin_in_Sweden.jpg",
    icon: "👨‍🚀",
    description: "On April 12, 1961, Soviet cosmonaut Yuri Alexeyevich Gagarin became the first human to travel into space, completing one orbit of Earth aboard Vostok 1. His flight lasted 108 minutes, reaching an altitude of 327 km. Upon re-entry, Gagarin ejected from the capsule at 7 km altitude and parachuted to Earth separately — standard procedure for Vostok missions.",
    importance: "Gagarin's flight was one of the most significant events in human history, proving that human spaceflight was possible. His words 'Poyekhali!' (Let's go!) became iconic. April 12 is now celebrated as Yuri's Night worldwide.",
    facts: [
      "Gagarin's call sign during the mission was 'Cedar'",
      "He experienced about 5g of deceleration during re-entry",
      "His complete flight lasted 108 minutes",
      "Gagarin was not in control of Vostok 1 — it was fully automated",
      "He died on March 27, 1968, in a MiG-15 training jet crash"
    ],
    stats: { duration: "108 min", altitude: "327 km", speed: "27,400 km/h", orbits: 1 },
    color: "#e63946"
  },
  {
    id: "tereshkova",
    year: 1963,
    title: "Valentina Tereshkova — First Woman in Space",
    category: "Milestone",
    tags: ["tereshkova", "soviet union", "vostok 6", "first woman", "cosmonaut"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Valentina_Tereshkova_crop.jpg/800px-Valentina_Tereshkova_crop.jpg",
    icon: "👩‍🚀",
    description: "On June 16, 1963, Valentina Vladimirovna Tereshkova became the first woman to travel to space, piloting Vostok 6. A textile factory worker and amateur parachutist before being selected as a cosmonaut, she orbited Earth 48 times over nearly 3 days. Tereshkova remains the only woman to have flown a solo space mission.",
    importance: "Tereshkova's flight broke the gender barrier in spaceflight and demonstrated that women could perform equally to men in space. She became a global symbol of equality and achievement.",
    facts: [
      "Tereshkova was selected from 400 female candidates",
      "She orbited Earth 48 times in 70 hours and 50 minutes",
      "Her call sign was 'Seagull' (Chaika in Russian)",
      "She experienced severe nausea and discomfort during the mission",
      "The next woman in space wouldn't fly until Sally Ride in 1983 — 20 years later"
    ],
    stats: { duration: "70h 50m", orbits: 48, altitude: "231 km", age: 26 },
    color: "#ff9ff3"
  },
  {
    id: "first-spacewalk",
    year: 1965,
    title: "First Spacewalk — Alexei Leonov",
    category: "Milestone",
    tags: ["leonov", "spacewalk", "EVA", "voskhod 2", "soviet union"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Leonov_spacewalk.jpg/800px-Leonov_spacewalk.jpg",
    icon: "🧑‍🚀",
    description: "On March 18, 1965, Soviet cosmonaut Alexei Leonov performed humanity's first spacewalk (Extra-Vehicular Activity / EVA) from Voskhod 2, spending 12 minutes outside the spacecraft. During re-entry into the airlock, his suit inflated so much he had to release pressure to fit back through the hatch — a near-fatal incident kept secret for decades.",
    importance: "The spacewalk was essential to proving that astronauts could work outside their spacecraft — a critical capability for assembling space stations, repairing satellites, and eventually walking on the Moon.",
    facts: [
      "Leonov's spacewalk lasted 12 minutes and 9 seconds",
      "His spacesuit inflated so much he couldn't re-enter the airlock normally",
      "He had to secretly bleed pressure from his suit to get back in",
      "American astronaut Ed White performed the first US spacewalk just 3 months later",
      "Leonov later designed the docking mechanism for the Apollo-Soyuz mission"
    ],
    stats: { duration: "12 min 9 sec", altitude: "495 km", distanceFromCraft: "5.35 m" },
    color: "#54a0ff"
  },
  {
    id: "apollo-11",
    year: 1969,
    title: "Apollo 11 — First Moon Landing",
    category: "Milestone",
    tags: ["apollo 11", "moon landing", "armstrong", "aldrin", "NASA", "1969"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/800px-Aldrin_Apollo_11_original.jpg",
    icon: "🌙",
    description: "On July 20, 1969, NASA's Apollo 11 mission fulfilled President Kennedy's 1961 challenge by landing astronauts Neil Armstrong and Buzz Aldrin on the Moon. Armstrong became the first human to set foot on another world with the words 'That's one small step for man, one giant leap for mankind.' Michael Collins orbited above in the Command Module. The crew returned safely on July 24.",
    importance: "Apollo 11 remains humanity's greatest exploratory achievement. It proved that humans could travel to another world and return safely, inspiring generations and advancing science, technology, and engineering across countless fields.",
    facts: [
      "Neil Armstrong's first words on the Moon were 'That's one small step for man, one giant leap for mankind'",
      "Armstrong and Aldrin spent 21 hours 36 minutes on the lunar surface",
      "They collected 21.55 kg of lunar samples",
      "The mission used 400,000 engineers, scientists, and technicians",
      "The Saturn V rocket remains the most powerful rocket ever successfully flown"
    ],
    stats: { missionDuration: "8d 3h 18m", lunarSurface: "21h 36m", samplesCollected: "21.55 kg", crew: 3 },
    color: "#f9ca24"
  },
  {
    id: "salyut-1",
    year: 1971,
    title: "Salyut 1 — First Space Station",
    category: "Technology",
    tags: ["salyut 1", "space station", "soviet union", "orbital", "1971"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Salyut_1.jpg/800px-Salyut_1.jpg",
    icon: "🛰️",
    description: "Launched on April 19, 1971, Salyut 1 was the world's first space station. The Soviet station hosted one crew (Soyuz 11) for 23 days. Tragically, all three cosmonauts — Georgi Dobrovolsky, Viktor Patsayev, and Vladislav Volkov — died on re-entry when a valve accidentally opened, depressurizing the descent module.",
    importance: "Salyut 1 proved the concept of a permanent habitable outpost in orbit, beginning the era of space stations. Despite its tragic end, it led directly to improved safety systems and the long-duration space station programs that followed.",
    facts: [
      "Salyut 1 was 20 meters long and weighed 18.9 tonnes",
      "Only one crew (Soyuz 11) successfully occupied it",
      "The three cosmonauts of Soyuz 11 died on re-entry — the only humans to die in space",
      "Salyut 1 re-entered Earth's atmosphere on October 11, 1971",
      "Its design influenced all subsequent Soviet and Russian space stations"
    ],
    stats: { length: "20 m", weight: "18.9 tonnes", launchDate: "Apr 19, 1971", crews: 1 },
    color: "#ee5a24"
  },
  {
    id: "apollo-17",
    year: 1972,
    title: "Apollo 17 — Last Humans on the Moon",
    category: "Milestone",
    tags: ["apollo 17", "moon", "cernan", "schmitt", "last moonwalk"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Harrison_Schmitt_Apollo_17.jpg/800px-Harrison_Schmitt_Apollo_17.jpg",
    icon: "🌕",
    description: "Apollo 17, launched December 7, 1972, was the final mission in NASA's Apollo program. Commander Gene Cernan and geologist Harrison Schmitt spent over 75 hours on the lunar surface in the Taurus-Littrow valley, collecting 110.5 kg of samples — the most ever returned from the Moon. Ron Evans orbited above. Gene Cernan was the last human to walk on the Moon.",
    importance: "Apollo 17 marked the end of the first era of lunar exploration and collected the most scientifically valuable samples of the program. Its farewell signaled a pivot toward Earth orbit and space stations for the decades ahead.",
    facts: [
      "Apollo 17 was the last crewed mission to fly beyond low Earth orbit",
      "Harrison Schmitt was the first (and only) professional geologist to walk on the Moon",
      "The crew collected 110.5 kg of moon rocks — the most from any Apollo mission",
      "Gene Cernan's last words on the Moon: 'We leave as we came and, God willing, as we shall return'",
      "The famous 'Blue Marble' photograph of Earth was taken during this mission"
    ],
    stats: { lunarSurface: "75h 0m", samplesCollected: "110.5 kg", distanceTraveled: "35 km" },
    color: "#a29bfe"
  },
  {
    id: "skylab",
    year: 1973,
    title: "Skylab — America's First Space Station",
    category: "Technology",
    tags: ["skylab", "NASA", "space station", "1973", "United States"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Skylab_in_orbit.jpg/800px-Skylab_in_orbit.jpg",
    icon: "🏠",
    description: "Launched May 14, 1973, Skylab was the United States' first space station. Despite suffering damage during launch (losing a micrometeorite shield and one solar panel), Skylab was saved by creative astronaut repairs and hosted three crews for missions lasting up to 84 days. It conducted thousands of scientific experiments in medicine, Earth observation, and solar astronomy.",
    importance: "Skylab proved that humans could live and work productively in space for extended periods, gathering vital medical data on long-duration spaceflight that informed the design of all future space stations.",
    facts: [
      "Skylab was made from a converted Saturn V rocket stage",
      "The first crew performed a dramatic spacewalk to repair a stuck solar panel",
      "The longest Skylab mission lasted 84 days",
      "Skylab re-entered Earth's atmosphere on July 11, 1979",
      "Debris from Skylab landed in Western Australia and caused a global media sensation"
    ],
    stats: { weight: "77 tonnes", crews: 3, longestMission: "84 days", experiments: 2500 },
    color: "#fdcb6e"
  },
  {
    id: "voyager-1",
    year: 1977,
    title: "Voyager 1 — Journey to the Stars",
    category: "Exploration",
    tags: ["voyager 1", "NASA", "outer planets", "interstellar", "golden record"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Voyager_spacecraft.jpg/800px-Voyager_spacecraft.jpg",
    icon: "🛸",
    description: "Launched September 5, 1977, Voyager 1 is humanity's most distant spacecraft. It conducted close flybys of Jupiter (1979) and Saturn (1980), revealing volcanic activity on Io and the complex structure of Saturn's rings. In 2012, Voyager 1 became the first human-made object to enter interstellar space. It carries the Golden Record — a message to any civilization that might find it.",
    importance: "Voyager 1 revolutionized our understanding of the outer solar system and continues to send back data from interstellar space. It remains the farthest human-made object ever built.",
    facts: [
      "Voyager 1 is over 23 billion km from Earth as of 2024",
      "Its radio signals take over 22 hours to reach Earth",
      "It discovered active volcanoes on Jupiter's moon Io",
      "The Golden Record contains 115 images, music, and greetings in 55 languages",
      "Voyager 1 crossed into interstellar space on August 25, 2012"
    ],
    stats: { launchDate: "Sep 5, 1977", speed: "61,500 km/h", distance: "23+ billion km", powerSource: "RTG" },
    color: "#6c5ce7"
  },
  {
    id: "space-shuttle",
    year: 1981,
    title: "First Space Shuttle Launch — Columbia",
    category: "Technology",
    tags: ["space shuttle", "columbia", "reusable", "NASA", "STS-1"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/STS-1_Columbia_launch.jpg/800px-STS-1_Columbia_launch.jpg",
    icon: "🚀",
    description: "On April 12, 1981 — exactly 20 years after Gagarin's flight — Space Shuttle Columbia launched on STS-1, the first mission of NASA's reusable Space Shuttle program. Crewed by John Young and Robert Crippen, the two-day shakedown flight proved the concept of a reusable orbital spacecraft. The Shuttle flew 135 missions over 30 years, deploying the Hubble Space Telescope and building the ISS.",
    importance: "The Space Shuttle was the first reusable orbital spacecraft, dramatically changing the economics and logistics of spaceflight. It enabled the assembly of the International Space Station and repair of the Hubble Space Telescope.",
    facts: [
      "Columbia's first flight lasted 2 days, 6 hours, and 20 minutes",
      "The Shuttle fleet flew 135 missions total before retirement in 2011",
      "Challenger (1986) and Columbia (2003) were lost in catastrophic accidents",
      "The Space Shuttle could carry up to 7 crew members",
      "The Shuttle's main engines were reused up to 55 times"
    ],
    stats: { missions: 135, crew: "Up to 7", payloadCapacity: "24 tonnes", speed: "28,000 km/h" },
    color: "#fd79a8"
  },
  {
    id: "mir",
    year: 1986,
    title: "Mir Space Station",
    category: "Technology",
    tags: ["mir", "soviet union", "space station", "1986", "modular"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Mir_space_station.jpg/800px-Mir_space_station.jpg",
    icon: "🛰️",
    description: "Launched February 20, 1986, the Soviet space station Mir was the first modular space station and the world's first continuously inhabited long-term research station in space. Over its 15 years of service, Mir hosted 28 long-duration expeditions and was visited by astronauts from 12 nations. It was de-orbited on March 23, 2001.",
    importance: "Mir was humanity's home in space for 15 years, setting records for long-duration spaceflight and international cooperation. The US-Russian Shuttle-Mir program laid the diplomatic and technical groundwork for the ISS.",
    facts: [
      "Mir was continuously inhabited for nearly 10 years (1989–1999)",
      "Cosmonaut Valeri Polyakov spent 437 consecutive days aboard Mir — a record",
      "American astronaut Shannon Lucid spent 188 days on Mir",
      "Mir suffered a fire and a collision with a cargo ship during its lifetime",
      "Mir splashed down in the South Pacific after controlled re-entry in 2001"
    ],
    stats: { service: "1986–2001", modules: 6, longestStay: "437 days", visitors: 104 },
    color: "#e17055"
  },
  {
    id: "hubble",
    year: 1990,
    title: "Hubble Space Telescope",
    category: "Science",
    tags: ["hubble", "NASA", "telescope", "1990", "space telescope"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/HST-SM4.jpeg/800px-HST-SM4.jpeg",
    icon: "🔭",
    description: "Launched April 24, 1990, the Hubble Space Telescope transformed astronomy. Operating above the distorting effects of Earth's atmosphere, Hubble captures images of unprecedented clarity, from nearby planets to galaxies billions of light-years away. A flawed mirror required a 1993 servicing mission to install corrective optics — a dramatic in-space repair that became an engineering triumph.",
    importance: "Hubble has fundamentally changed our understanding of the universe. Its observations confirmed the expansion of the universe is accelerating, helped determine the age of the universe at 13.8 billion years, and captured iconic images like the Pillars of Creation.",
    facts: [
      "Hubble's primary mirror has a diameter of 2.4 meters",
      "It orbits Earth at an altitude of about 547 km",
      "Hubble has made over 1.5 million observations",
      "The original flawed mirror was corrected by astronauts during SM1 in December 1993",
      "Hubble has contributed to over 19,000 peer-reviewed scientific papers"
    ],
    stats: { altitude: "547 km", mirrorDiameter: "2.4 m", observations: "1.5M+", papers: 19000 },
    color: "#00b894"
  },
  {
    id: "mars-pathfinder",
    year: 1997,
    title: "Mars Pathfinder & Sojourner Rover",
    category: "Exploration",
    tags: ["mars pathfinder", "sojourner", "mars", "rover", "NASA", "1997"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Pathfinder_rover_area.jpg/800px-Pathfinder_rover_area.jpg",
    icon: "🤖",
    description: "Mars Pathfinder landed on Mars on July 4, 1997, deploying the Sojourner rover — the first wheeled vehicle to operate on another planet. The mission used an innovative airbag landing system and delivered 2.3 billion bits of data to Earth, including 16,000 images and chemical analyses of 15 rocks and soil patches, revealing Mars' ancient wet and warmer history.",
    importance: "Pathfinder demonstrated new, cost-effective ways to land on Mars and proved that small, mobile rovers could conduct meaningful science. It rekindled public excitement about Mars and paved the way for Spirit, Opportunity, and Curiosity.",
    facts: [
      "Sojourner was the size of a microwave oven, weighing 11.5 kg",
      "It traveled a total of about 100 meters on Mars",
      "The mission cost $280 million — far less than Viking in 1976",
      "Pathfinder used a radical airbag landing system, bouncing 15 times",
      "The mission returned over 2.3 billion bits of data"
    ],
    stats: { roverWeight: "11.5 kg", distanceTraveled: "~100 m", images: 16000, cost: "$280M" },
    color: "#e74c3c"
  },
  {
    id: "iss",
    year: 1998,
    title: "International Space Station",
    category: "Technology",
    tags: ["ISS", "space station", "international", "NASA", "1998", "modular"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/International_Space_Station_after_undocking_of_STS-132.jpg/800px-International_Space_Station_after_undocking_of_STS-132.jpg",
    icon: "🛰️",
    description: "Construction of the International Space Station (ISS) began in November 1998 with the Russian Zarya module. A joint project of 15 nations led by the USA and Russia, the ISS has been continuously inhabited since November 2000. As large as a football field, it serves as a laboratory for science in microgravity, technology development, and Earth observation.",
    importance: "The ISS is the largest and most complex international scientific and engineering project in history. It has hosted hundreds of astronauts and produced thousands of scientific studies in biology, physics, materials science, and medicine.",
    facts: [
      "The ISS travels at 7.66 km/s, completing 15.5 orbits per day",
      "It has been continuously inhabited since November 2, 2000",
      "The ISS spans the length of a football field — 109 meters",
      "Building the ISS required 42 assembly flights over 13 years",
      "The station has hosted over 270 people from 20 countries"
    ],
    stats: { length: "109 m", weight: "420 tonnes", altitude: "408 km", crew: "6–7" },
    color: "#0984e3"
  },
  {
    id: "spaceshipone",
    year: 2004,
    title: "SpaceShipOne — First Private Spacecraft",
    category: "Technology",
    tags: ["SpaceShipOne", "Burt Rutan", "Virgin Galactic", "private spaceflight", "X Prize"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/SpaceShipOne_first_flight.jpg/800px-SpaceShipOne_first_flight.jpg",
    icon: "✈️",
    description: "On June 21, 2004, SpaceShipOne, designed by Burt Rutan and funded by Microsoft co-founder Paul Allen, became the first privately developed spacecraft to reach space. On October 4, 2004, it completed two flights above 100 km within two weeks to win the $10 million Ansari X Prize, launching the era of commercial spaceflight.",
    importance: "SpaceShipOne demonstrated that private companies could design, build, and fly spacecraft to space — fundamentally disrupting the assumption that only governments could access space. It directly inspired SpaceX, Blue Origin, and the entire commercial space industry.",
    facts: [
      "SpaceShipOne was the first privately funded vehicle to reach space",
      "It won the $10 million Ansari X Prize in October 2004",
      "The craft used a unique 'feathering' re-entry system for safety",
      "It was carried aloft by the WhiteKnightOne mothership before firing its rocket motor",
      "The X Prize design is the basis for Virgin Galactic's SpaceShipTwo"
    ],
    stats: { maxAltitude: "112 km", prize: "$10 million", flights: 17 },
    color: "#55efc4"
  },
  {
    id: "new-horizons",
    year: 2006,
    title: "New Horizons — Mission to Pluto",
    category: "Exploration",
    tags: ["new horizons", "pluto", "kuiper belt", "NASA", "2006"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Pluto_in_True_Color_-_High-Res.jpg/800px-Pluto_in_True_Color_-_High-Res.jpg",
    icon: "🌌",
    description: "Launched January 19, 2006, New Horizons was the fastest spacecraft ever launched (57,600 km/h). After a 9.5-year journey covering over 6.4 billion km, it flew past Pluto on July 14, 2015, revealing it as a geologically active world with mountains of water ice, nitrogen glaciers, and a thin atmosphere — far more complex than anyone expected.",
    importance: "New Horizons provided humanity's first close-up views of Pluto and its moons, transforming a fuzzy dot into a detailed world. It's now exploring the Kuiper Belt, expanding our knowledge of the outer solar system.",
    facts: [
      "New Horizons was the fastest spacecraft ever launched at 57,600 km/h",
      "It took 9.5 years to reach Pluto",
      "Pluto's heart-shaped nitrogen ice plain is named Tombaugh Regio",
      "The spacecraft found mountains 3,500 meters tall on Pluto",
      "New Horizons flew past Kuiper Belt Object Arrokoth (2014 MU69) in January 2019"
    ],
    stats: { launchSpeed: "57,600 km/h", distance: "6.4 billion km", flybyDate: "Jul 14, 2015" },
    color: "#fd79a8"
  },
  {
    id: "curiosity-rover",
    year: 2012,
    title: "Curiosity Rover Lands on Mars",
    category: "Exploration",
    tags: ["curiosity", "mars", "rover", "NASA", "2012", "gale crater"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg/800px-Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg",
    icon: "🤖",
    description: "On August 6, 2012, NASA's Curiosity rover landed in Gale Crater using a revolutionary 'Sky Crane' landing system. The size of a car, Curiosity carries 10 scientific instruments and has driven over 28 km on Mars. Its most important discovery: ancient Mars had the right chemistry to support microbial life — rivers and lakes once existed in Gale Crater.",
    importance: "Curiosity proved Mars was once habitable, a transformative scientific finding. It also demonstrated advanced landing technology that paved the way for Perseverance and future human missions.",
    facts: [
      "Curiosity used the 'Sky Crane' landing system — a rocket-powered descent stage that lowered the rover on cables",
      "The rover weighs 899 kg — about the size of a small SUV",
      "It has driven over 28 km on Mars",
      "Curiosity discovered ancient organic molecules, suggesting past habitability",
      "Its nuclear power source will keep it operational until at least the 2030s"
    ],
    stats: { weight: "899 kg", distanceDriven: "28+ km", instruments: 10, power: "RTG nuclear" },
    color: "#e17055"
  },
  {
    id: "new-horizons-pluto",
    year: 2015,
    title: "New Horizons Reaches Pluto",
    category: "Exploration",
    tags: ["new horizons", "pluto", "kuiper belt", "2015", "flyby"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Pluto-mountains-plains-9-17-15.jpg/800px-Pluto-mountains-plains-9-17-15.jpg",
    icon: "🌑",
    description: "On July 14, 2015, New Horizons made its historic closest approach to Pluto at just 12,500 km. The images and data revealed Pluto to be a world of stunning complexity: towering water-ice mountains up to 3,500 m high, vast nitrogen ice plains (the 'heart'), possible subsurface oceans, a thin but layered atmosphere, and its large moon Charon bearing a dramatic red polar cap.",
    importance: "The Pluto flyby was a triumph of long-range navigation and mission planning, delivering comprehensive data on the last major unexplored body in our solar system. It reinvigorated public enthusiasm for space exploration.",
    facts: [
      "The closest approach was 12,500 km from Pluto's surface",
      "Data downlink took 16 months to complete due to the slow transmission rate",
      "The heart-shaped region is Tombaugh Regio, named after Pluto's discoverer",
      "Pluto's moon Charon has a canyon system 9 km deep",
      "Scientists discovered that Pluto may have a subsurface ocean of liquid water"
    ],
    stats: { closestApproach: "12,500 km", dataReturn: "6.25 GB", downloadTime: "16 months" },
    color: "#636e72"
  },
  {
    id: "crew-dragon",
    year: 2020,
    title: "SpaceX Crew Dragon — Commercial Crew",
    category: "Technology",
    tags: ["SpaceX", "Crew Dragon", "NASA", "commercial crew", "2020"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Crew_Dragon_C204_on_Pad_39A_%28cropped%29.jpg/800px-Crew_Dragon_C204_on_Pad_39A_%28cropped%29.jpg",
    icon: "🐉",
    description: "On May 30, 2020, SpaceX's Crew Dragon capsule carried astronauts Bob Behnken and Doug Hurley to the ISS — the first crewed orbital launch from American soil since the Space Shuttle's retirement in 2011. The mission, Demo-2, validated SpaceX's commercial crew transportation capability and began a new era of commercially operated human spaceflight.",
    importance: "Crew Dragon restored the United States' ability to launch astronauts independently from American soil, ending reliance on Russian Soyuz flights. It also validated the commercial model for human spaceflight, with SpaceX earning NASA certification.",
    facts: [
      "Demo-2 was the first crewed orbital mission from US soil since STS-135 in 2011",
      "Behnken and Hurley spent 64 days aboard the ISS",
      "Crew Dragon is reusable — the same capsule has flown multiple missions",
      "The spacecraft uses a touchscreen interface instead of physical switches",
      "SpaceX received $2.6 billion to develop Crew Dragon under Commercial Crew"
    ],
    stats: { crew: 2, missionDuration: "64 days", launchDate: "May 30, 2020", reusable: true },
    color: "#00cec9"
  },
  {
    id: "james-webb",
    year: 2021,
    title: "James Webb Space Telescope",
    category: "Science",
    tags: ["james webb", "JWST", "NASA", "infrared", "2021", "telescope"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Webb%27s_First_Deep_Field_%28adjusted%29.jpg/800px-Webb%27s_First_Deep_Field_%28adjusted%29.jpg",
    icon: "🔭",
    description: "Launched December 25, 2021, the James Webb Space Telescope (JWST) is the most powerful space telescope ever built. Positioned at the L2 Lagrange point 1.5 million km from Earth, JWST observes in infrared, seeing through dust clouds and back to within 200 million years of the Big Bang. Its first images revealed cosmic structures of breathtaking detail, from galaxy clusters to stellar nurseries.",
    importance: "JWST is revolutionizing astronomy, enabling scientists to study the first galaxies, the atmospheres of exoplanets for signs of life, and the formation of stars and planetary systems in unprecedented detail.",
    facts: [
      "JWST's primary mirror is 6.5 meters in diameter, made of 18 hexagonal gold-coated segments",
      "It operates at -233°C to detect infrared radiation",
      "JWST is positioned at the L2 Lagrange point, 1.5 million km from Earth",
      "Its sunshield is the size of a tennis court",
      "JWST can detect the heat signature of a bumblebee at the Moon's distance"
    ],
    stats: { mirrorDiameter: "6.5 m", position: "L2 (1.5M km)", wavelength: "Infrared", cost: "$10 billion" },
    color: "#a29bfe"
  },
  {
    id: "artemis-1",
    year: 2022,
    title: "Artemis I — Return to the Moon",
    category: "Milestone",
    tags: ["artemis", "NASA", "SLS", "Orion", "moon", "2022"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Artemis_I_launch_on_November_16%2C_2022.jpg/800px-Artemis_I_launch_on_November_16%2C_2022.jpg",
    icon: "🚀",
    description: "On November 16, 2022, NASA's Space Launch System (SLS) — the most powerful rocket since Saturn V — launched the uncrewed Orion spacecraft on Artemis I, a 25-day mission around the Moon. Orion traveled farther from Earth than any human-rated spacecraft in history (450,000 km) and returned successfully, validating all systems for crewed lunar return.",
    importance: "Artemis I proved that NASA's new Moon rocket and spacecraft work as designed, clearing the path for Artemis II (crewed lunar flyby) and Artemis III (first woman and next man on the Moon).",
    facts: [
      "SLS produced 8.8 million pounds of thrust at launch — more than Saturn V",
      "Orion reached a maximum distance of 450,000 km from Earth",
      "The mission lasted 25.5 days",
      "Orion carried 10 CubeSats for science experiments",
      "The crew module splashed down in the Pacific Ocean on December 11, 2022"
    ],
    stats: { thrust: "8.8M lbs", maxDistance: "450,000 km", duration: "25.5 days", splashdown: "Dec 11, 2022" },
    color: "#fd79a8"
  },
  {
    id: "osiris-rex",
    year: 2023,
    title: "OSIRIS-REx Returns Asteroid Samples",
    category: "Science",
    tags: ["OSIRIS-REx", "asteroid", "Bennu", "sample return", "2023", "NASA"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Bennu_mosaic_OSIRIS-REx.jpg/800px-Bennu_mosaic_OSIRIS-REx.jpg",
    icon: "☄️",
    description: "On September 24, 2023, NASA's OSIRIS-REx capsule landed in Utah containing more than 70 grams of pristine material from asteroid Bennu — the largest asteroid sample ever returned to Earth. Launched in 2016, the spacecraft briefly touched asteroid Bennu in 2020 using a 'touch-and-go' sample collection technique. Analysis of the samples will reveal the organic chemistry of the early solar system.",
    importance: "Asteroid samples are pristine time capsules from the formation of the solar system 4.5 billion years ago. OSIRIS-REx samples may contain organic molecules that contributed to the origin of life on Earth.",
    facts: [
      "OSIRIS-REx collected more than 70 grams of material from Bennu's surface",
      "The mission launched on September 8, 2016",
      "Bennu is a carbon-rich asteroid roughly 500 meters in diameter",
      "The sample capsule parachuted to the Utah Test and Training Range",
      "After release, the spacecraft was renamed OSIRIS-APEX and continued to asteroid Apophis"
    ],
    stats: { sampleMass: "70+ grams", asteroidDistance: "330M km", launchDate: "Sep 8, 2016", asteroidSize: "500 m" },
    color: "#74b9ff"
  },
  {
    id: "artemis-future",
    year: 2024,
    title: "Artemis Program — Latest Developments",
    category: "Future",
    tags: ["artemis", "NASA", "moon", "future", "2024", "2025"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Artemis_logo.svg/800px-Artemis_logo.svg.png",
    icon: "🌙",
    description: "As of 2024, NASA's Artemis program continues to advance humanity's return to the Moon. Artemis II will carry a crew of four (including the first woman and first Black astronaut) on a lunar flyby. Artemis III aims to land the first woman and next man on the Moon's south pole, targeting the permanently shadowed regions where water ice has been confirmed. SpaceX's Starship serves as the Human Landing System.",
    importance: "Artemis represents not just a return to the Moon, but the establishment of a permanent human presence at the lunar south pole — a gateway to eventual human missions to Mars.",
    facts: [
      "Artemis II crew includes Christina Koch (first woman to lunar distance), Reid Wiseman, Victor Glover, and Jeremy Hansen",
      "Artemis III will target the lunar south pole for its water ice deposits",
      "SpaceX's Starship won the Human Landing System contract",
      "The Lunar Gateway orbital station will support Artemis missions",
      "NASA plans to have humans on Mars by the 2040s"
    ],
    stats: { targetLanding: "Lunar South Pole", artemisIITarget: "2025", marsGoal: "2040s" },
    color: "#fd79a8"
  },
  {
    id: "future-missions",
    year: 2030,
    title: "Future Missions — The Next Frontier",
    category: "Future",
    tags: ["future", "mars", "deep space", "moon base", "commercial"],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/MARS_PHOENIX.jpg/800px-MARS_PHOENIX.jpg",
    icon: "🔮",
    description: "The coming decades promise revolutionary missions: crewed Mars landings by NASA and SpaceX in the 2030–2040s, permanent lunar bases at the south pole, nuclear-powered spacecraft for rapid interplanetary travel, mining of asteroid resources, the Europa Clipper mission to Jupiter's moon (possibly harboring life), and next-generation space telescopes that may detect biosignatures on exoplanets.",
    importance: "Humanity stands at the threshold of becoming a multi-planetary species. The technology being developed today — reusable rockets, in-situ resource utilization, closed-loop life support — will determine whether humans can sustain life beyond Earth.",
    facts: [
      "SpaceX aims to land humans on Mars in the late 2020s or early 2030s",
      "NASA's Europa Clipper will study Jupiter's icy moon for habitability in 2030",
      "The Nancy Grace Roman Telescope will survey billions of galaxies",
      "China and Russia plan a joint lunar research station by 2035",
      "Private companies are developing asteroid mining technology"
    ],
    stats: { nextMilestone: "Crewed Mars Landing", estimatedDate: "2030s–2040s" },
    color: "#00b894"
  }
];

// ============================================================
// QUIZ QUESTION BANK (150+ Questions)
// ============================================================
const QUIZ_BANK = [
  // ── Galileo & Early Astronomy ───────────────────────────────
  { id: 1, type: "multiple", category: "Early Astronomy", question: "What year did Galileo improve the telescope for astronomical use?", options: ["1595", "1609", "1620", "1543"], answer: "1609", explanation: "Galileo dramatically improved the Dutch spyglass in 1609, creating a telescope with 30× magnification." },
  { id: 2, type: "truefalse", category: "Early Astronomy", question: "Galileo discovered four moons orbiting Jupiter.", answer: "True", explanation: "Galileo discovered Io, Europa, Ganymede, and Callisto — now called the Galilean moons." },
  { id: 3, type: "multiple", category: "Early Astronomy", question: "What was Galileo's astronomical book published in 1610?", options: ["De Revolutionibus", "Sidereus Nuncius", "Principia", "Astronomia Nova"], answer: "Sidereus Nuncius", explanation: "Sidereus Nuncius (Starry Messenger) published Galileo's telescopic observations in 1610." },
  { id: 4, type: "multiple", category: "Early Astronomy", question: "How many times did Galileo's improved telescope magnify objects?", options: ["8×", "15×", "30×", "50×"], answer: "30×", explanation: "Galileo achieved 30× magnification, far exceeding existing Dutch instruments." },
  { id: 5, type: "multiple", category: "Early Astronomy", question: "Newton's Principia was published in which year?", options: ["1665", "1687", "1700", "1543"], answer: "1687", explanation: "Isaac Newton published Philosophiæ Naturalis Principia Mathematica in 1687." },
  { id: 6, type: "truefalse", category: "Early Astronomy", question: "Newton's Principia was funded by astronomer Edmond Halley.", answer: "True", explanation: "Halley persuaded Newton to publish and personally funded the cost of printing." },
  { id: 7, type: "multiple", category: "Early Astronomy", question: "How many volumes does Newton's Principia contain?", options: ["1", "2", "3", "5"], answer: "3", explanation: "The Principia is divided into three books covering mechanics, fluid dynamics, and gravitation." },

  // ── Robert Goddard & Early Rocketry ────────────────────────
  { id: 8, type: "multiple", category: "Rocketry", question: "Robert Goddard launched the world's first liquid-fueled rocket in which year?", options: ["1919", "1926", "1930", "1942"], answer: "1926", explanation: "Goddard's first liquid-fueled rocket, 'Nell,' launched on March 16, 1926." },
  { id: 9, type: "multiple", category: "Rocketry", question: "What propellants did Goddard's first rocket use?", options: ["Solid gunpowder", "Liquid oxygen and kerosene", "Liquid oxygen and gasoline", "Hydrogen peroxide"], answer: "Liquid oxygen and gasoline", explanation: "Goddard used liquid oxygen and gasoline in the first liquid-fueled rocket." },
  { id: 10, type: "truefalse", category: "Rocketry", question: "Goddard's first liquid-fueled rocket reached an altitude of 12.5 meters.", answer: "True", explanation: "The rocket reached 12.5 meters and flew for 2.5 seconds on March 16, 1926." },
  { id: 11, type: "multiple", category: "Rocketry", question: "How many patents related to rockets did Robert Goddard hold?", options: ["48", "100", "214", "312"], answer: "214", explanation: "Goddard held 214 patents related to rockets and jet propulsion." },
  { id: 12, type: "multiple", category: "Rocketry", question: "What NASA facility is named after Robert Goddard?", options: ["Kennedy Space Center", "Goddard Space Flight Center", "Johnson Space Center", "Ames Research Center"], answer: "Goddard Space Flight Center", explanation: "NASA's Goddard Space Flight Center in Greenbelt, Maryland is named in his honor." },
  { id: 13, type: "multiple", category: "Rocketry", question: "The German V-2 rocket first reached space in which year?", options: ["1939", "1940", "1942", "1945"], answer: "1942", explanation: "The V-2 reached space (84.5 km altitude) on October 3, 1942." },
  { id: 14, type: "multiple", category: "Rocketry", question: "Who was the chief designer of the V-2 rocket?", options: ["Hermann Oberth", "Wernher von Braun", "Robert Goddard", "Sergei Korolev"], answer: "Wernher von Braun", explanation: "Wernher von Braun led V-2 development at Peenemünde, then later worked for NASA." },
  { id: 15, type: "multiple", category: "Rocketry", question: "What altitude did the V-2 reach on its first successful flight to space?", options: ["50 km", "84.5 km", "100 km", "120 km"], answer: "84.5 km", explanation: "The V-2 reached 84.5 km on October 3, 1942, crossing the Kármán line occurs at 100 km." },

  // ── Sputnik & Space Race ────────────────────────────────────
  { id: 16, type: "multiple", category: "Space Race", question: "When was Sputnik 1 launched?", options: ["October 4, 1957", "November 3, 1957", "January 31, 1958", "April 12, 1961"], answer: "October 4, 1957", explanation: "Sputnik 1, the first artificial satellite, was launched on October 4, 1957." },
  { id: 17, type: "multiple", category: "Space Race", question: "What did 'Sputnik' mean in Russian?", options: ["Star traveler", "Fellow traveler", "Space beacon", "Moon seeker"], answer: "Fellow traveler", explanation: "Sputnik means 'fellow traveler' or 'satellite' in Russian." },
  { id: 18, type: "multiple", category: "Space Race", question: "What was the diameter of Sputnik 1?", options: ["38 cm", "58 cm", "75 cm", "100 cm"], answer: "58 cm", explanation: "Sputnik 1 was a polished metal sphere 58 cm (23 inches) in diameter." },
  { id: 19, type: "truefalse", category: "Space Race", question: "Sputnik 1's launch directly led to the creation of NASA.", answer: "True", explanation: "Sputnik's launch shocked the US government and led directly to the National Aeronautics and Space Act creating NASA in 1958." },
  { id: 20, type: "multiple", category: "Space Race", question: "How long was Sputnik 1's orbital period?", options: ["48.1 min", "72.4 min", "96.2 min", "120 min"], answer: "96.2 min", explanation: "Sputnik 1 orbited Earth every 96.2 minutes at an altitude of 215–939 km." },
  { id: 21, type: "multiple", category: "Space Race", question: "What animal was Laika?", options: ["Cat", "Monkey", "Dog", "Chimpanzee"], answer: "Dog", explanation: "Laika was a stray mixed-breed dog selected from the streets of Moscow." },
  { id: 22, type: "truefalse", category: "Space Race", question: "There was a plan to bring Laika back to Earth safely.", answer: "False", explanation: "Sputnik 2 was a one-way mission; there was no recovery system for Laika." },
  { id: 23, type: "multiple", category: "Space Race", question: "NASA was established in which year?", options: ["1957", "1958", "1960", "1961"], answer: "1958", explanation: "NASA was established on October 1, 1958, replacing the earlier NACA." },

  // ── Yuri Gagarin ───────────────────────────────────────────
  { id: 24, type: "multiple", category: "First Humans", question: "How long was Yuri Gagarin's flight on April 12, 1961?", options: ["48 minutes", "108 minutes", "3 hours", "24 hours"], answer: "108 minutes", explanation: "Gagarin's Vostok 1 mission lasted exactly 108 minutes, completing one orbit of Earth." },
  { id: 25, type: "multiple", category: "First Humans", question: "What was Gagarin's call sign during the Vostok 1 mission?", options: ["Eagle", "Cedar", "Seagull", "Hawk"], answer: "Cedar", explanation: "Gagarin's call sign was 'Kedr' (Cedar in Russian)." },
  { id: 26, type: "multiple", category: "First Humans", question: "What famous phrase did Gagarin say just before launch?", options: ["Ad astra!", "Let's go! (Poyekhali!)", "One giant leap", "Into the cosmos"], answer: "Let's go! (Poyekhali!)", explanation: "Gagarin's famous exclamation 'Poyekhali!' (Let's go!) became iconic as the Vostok 1 lifted off." },
  { id: 27, type: "truefalse", category: "First Humans", question: "Gagarin manually piloted Vostok 1 for most of the mission.", answer: "False", explanation: "Vostok 1 was fully automated; Gagarin was a passenger. A key to manual override was sealed in an envelope in case of emergencies." },
  { id: 28, type: "multiple", category: "First Humans", question: "Who was the first woman to travel to space?", options: ["Sally Ride", "Valentina Tereshkova", "Svetlana Savitskaya", "Mae Jemison"], answer: "Valentina Tereshkova", explanation: "Valentina Tereshkova flew aboard Vostok 6 on June 16, 1963." },
  { id: 29, type: "multiple", category: "First Humans", question: "How many times did Valentina Tereshkova orbit Earth?", options: ["3", "12", "48", "100"], answer: "48", explanation: "Tereshkova orbited Earth 48 times over nearly 3 days (70 hours 50 minutes)." },
  { id: 30, type: "multiple", category: "First Humans", question: "What was Valentina Tereshkova's call sign in space?", options: ["Eagle", "Cedar", "Seagull (Chaika)", "Hawk"], answer: "Seagull (Chaika)", explanation: "Tereshkova's call sign was 'Chaika' — Russian for Seagull." },
  { id: 31, type: "multiple", category: "First Humans", question: "Who performed the first spacewalk?", options: ["Buzz Aldrin", "Ed White", "Alexei Leonov", "Neil Armstrong"], answer: "Alexei Leonov", explanation: "Soviet cosmonaut Alexei Leonov performed the first spacewalk on March 18, 1965." },
  { id: 32, type: "multiple", category: "First Humans", question: "How long did Leonov's first spacewalk last?", options: ["5 min", "12 min", "30 min", "2 hours"], answer: "12 min", explanation: "Leonov's spacewalk lasted 12 minutes and 9 seconds outside Voskhod 2." },

  // ── Apollo Program ─────────────────────────────────────────
  { id: 33, type: "multiple", category: "Apollo", question: "Who was the first human to walk on the Moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "Pete Conrad"], answer: "Neil Armstrong", explanation: "Neil Armstrong became the first human to walk on the Moon on July 20, 1969." },
  { id: 34, type: "multiple", category: "Apollo", question: "What were Neil Armstrong's first words on the Moon?", options: ["We have landed", "Houston, the Eagle has landed", "That's one small step for man, one giant leap for mankind", "We came in peace"], answer: "That's one small step for man, one giant leap for mankind", explanation: "These iconic words were spoken as Armstrong stepped onto the lunar surface at 02:56 UTC, July 21, 1969." },
  { id: 35, type: "multiple", category: "Apollo", question: "Who orbited the Moon while Armstrong and Aldrin walked on its surface?", options: ["Alan Shepard", "John Glenn", "Michael Collins", "Pete Conrad"], answer: "Michael Collins", explanation: "Michael Collins orbited the Moon alone in the Command Module Columbia." },
  { id: 36, type: "multiple", category: "Apollo", question: "How much lunar material did Apollo 11 collect?", options: ["5.5 kg", "10.4 kg", "21.55 kg", "50 kg"], answer: "21.55 kg", explanation: "Armstrong and Aldrin collected 21.55 kg (47.5 lbs) of lunar samples." },
  { id: 37, type: "multiple", category: "Apollo", question: "Which Apollo mission was the last to land on the Moon?", options: ["Apollo 14", "Apollo 15", "Apollo 16", "Apollo 17"], answer: "Apollo 17", explanation: "Apollo 17 in December 1972 was the final crewed lunar landing." },
  { id: 38, type: "multiple", category: "Apollo", question: "Who was the first professional geologist to walk on the Moon?", options: ["Gene Cernan", "Harrison Schmitt", "Alan Bean", "David Scott"], answer: "Harrison Schmitt", explanation: "Harrison Schmitt, a geologist, was the only professional scientist to walk on the Moon, during Apollo 17." },
  { id: 39, type: "multiple", category: "Apollo", question: "How many kg of Moon rocks did Apollo 17 collect?", options: ["21.55 kg", "77 kg", "110.5 kg", "150 kg"], answer: "110.5 kg", explanation: "Apollo 17 collected 110.5 kg — the most from any Apollo mission." },
  { id: 40, type: "truefalse", category: "Apollo", question: "Gene Cernan was the last human to walk on the Moon.", answer: "True", explanation: "Gene Cernan, commander of Apollo 17, was the last person to step off the lunar surface in December 1972." },
  { id: 41, type: "multiple", category: "Apollo", question: "What famous photograph was taken during Apollo 17?", options: ["Earthrise", "The Blue Marble", "Pale Blue Dot", "Family Portrait"], answer: "The Blue Marble", explanation: "Apollo 17's crew captured the iconic 'Blue Marble' photograph of Earth on December 7, 1972." },

  // ── Space Stations ─────────────────────────────────────────
  { id: 42, type: "multiple", category: "Space Stations", question: "What was the world's first space station?", options: ["Skylab", "Mir", "Salyut 1", "ISS"], answer: "Salyut 1", explanation: "Salyut 1, launched by the Soviet Union on April 19, 1971, was the world's first space station." },
  { id: 43, type: "multiple", category: "Space Stations", question: "How many crew members died in the Soyuz 11 re-entry tragedy?", options: ["0", "1", "2", "3"], answer: "3", explanation: "All three cosmonauts — Dobrovolsky, Patsayev, and Volkov — died when Soyuz 11's cabin depressurized on re-entry." },
  { id: 44, type: "multiple", category: "Space Stations", question: "Skylab was made from a converted stage of which rocket?", options: ["Titan II", "Saturn V", "Atlas", "Delta IV"], answer: "Saturn V", explanation: "Skylab was constructed from the third stage (S-IVB) of a Saturn V rocket." },
  { id: 45, type: "multiple", category: "Space Stations", question: "What was the longest single mission duration aboard Skylab?", options: ["28 days", "56 days", "84 days", "100 days"], answer: "84 days", explanation: "The Skylab 4 crew set a US record of 84 days in space." },
  { id: 46, type: "multiple", category: "Space Stations", question: "What is the longest time any human has spent continuously in space?", options: ["188 days", "266 days", "365 days", "437 days"], answer: "437 days", explanation: "Soviet cosmonaut Valeri Polyakov spent 437 consecutive days aboard Mir (1994–1995)." },
  { id: 47, type: "multiple", category: "Space Stations", question: "When did the ISS first become continuously inhabited?", options: ["October 1998", "November 2000", "January 2001", "February 2003"], answer: "November 2000", explanation: "The ISS has been continuously inhabited since the Expedition 1 crew arrived in November 2000." },
  { id: 48, type: "multiple", category: "Space Stations", question: "How long is the International Space Station?", options: ["73 meters", "90 meters", "109 meters", "150 meters"], answer: "109 meters", explanation: "The ISS spans 109 meters — roughly the length of an American football field." },
  { id: 49, type: "truefalse", category: "Space Stations", question: "The ISS was built by 15 nations.", answer: "True", explanation: "The ISS is a joint project of 15 nations, primarily led by the US, Russia, Europe, Japan, and Canada." },

  // ── Voyager ────────────────────────────────────────────────
  { id: 50, type: "multiple", category: "Deep Space", question: "When did Voyager 1 enter interstellar space?", options: ["1990", "2001", "2012", "2020"], answer: "2012", explanation: "Voyager 1 crossed into interstellar space on August 25, 2012." },
  { id: 51, type: "multiple", category: "Deep Space", question: "What is carried aboard Voyager as a message to other civilizations?", options: ["DNA sample", "Golden Record", "Crystal disk", "Laser beacon"], answer: "Golden Record", explanation: "Both Voyager probes carry the Golden Record with images, music, and greetings in 55 languages." },
  { id: 52, type: "truefalse", category: "Deep Space", question: "Voyager 1 is the most distant human-made object ever built.", answer: "True", explanation: "Voyager 1 is over 23 billion km from Earth as of 2024, making it the most distant human-made object." },
  { id: 53, type: "multiple", category: "Deep Space", question: "Voyager 1 discovered active volcanoes on which moon of Jupiter?", options: ["Europa", "Ganymede", "Callisto", "Io"], answer: "Io", explanation: "Voyager 1 discovered volcanic eruptions on Io during its Jupiter flyby in 1979." },

  // ── Space Shuttle ──────────────────────────────────────────
  { id: 54, type: "multiple", category: "Space Shuttle", question: "On what date did the first Space Shuttle Columbia launch?", options: ["April 12, 1981", "April 12, 1980", "July 4, 1982", "January 28, 1986"], answer: "April 12, 1981", explanation: "STS-1 launched on April 12, 1981 — exactly 20 years after Gagarin's flight." },
  { id: 55, type: "multiple", category: "Space Shuttle", question: "How many total missions did the Space Shuttle fleet complete?", options: ["85", "107", "135", "170"], answer: "135", explanation: "The Space Shuttle fleet flew 135 missions from 1981 to 2011." },
  { id: 56, type: "multiple", category: "Space Shuttle", question: "Which two Space Shuttles were destroyed in accidents?", options: ["Columbia and Discovery", "Challenger and Columbia", "Atlantis and Challenger", "Discovery and Atlantis"], answer: "Challenger and Columbia", explanation: "Challenger was lost on launch (January 28, 1986) and Columbia on re-entry (February 1, 2003)." },
  { id: 57, type: "multiple", category: "Space Shuttle", question: "What was the maximum crew size of the Space Shuttle?", options: ["4", "5", "7", "8"], answer: "7", explanation: "The Space Shuttle could carry up to 7 crew members." },

  // ── Hubble ─────────────────────────────────────────────────
  { id: 58, type: "multiple", category: "Science", question: "When was the Hubble Space Telescope launched?", options: ["April 24, 1988", "April 24, 1990", "March 15, 1992", "December 25, 1995"], answer: "April 24, 1990", explanation: "Hubble was launched aboard the Space Shuttle Discovery on April 24, 1990." },
  { id: 59, type: "multiple", category: "Science", question: "What is the diameter of Hubble's primary mirror?", options: ["1.5 meters", "2.4 meters", "3.2 meters", "4.0 meters"], answer: "2.4 meters", explanation: "Hubble has a 2.4-meter primary mirror." },
  { id: 60, type: "truefalse", category: "Science", question: "Hubble's original mirror had a manufacturing flaw that was corrected in orbit.", answer: "True", explanation: "COSTAR corrective optics were installed during the December 1993 servicing mission (SM1)." },
  { id: 61, type: "multiple", category: "Science", question: "Approximately how many peer-reviewed papers has Hubble contributed to?", options: ["2,000", "8,000", "19,000", "50,000"], answer: "19,000", explanation: "Hubble has contributed to more than 19,000 peer-reviewed scientific publications." },

  // ── Mars Exploration ───────────────────────────────────────
  { id: 62, type: "multiple", category: "Mars", question: "The Sojourner rover was part of which mission?", options: ["Viking", "Mars Pathfinder", "Mars Science Laboratory", "Mars 2020"], answer: "Mars Pathfinder", explanation: "Sojourner was deployed from Mars Pathfinder, landing on July 4, 1997." },
  { id: 63, type: "multiple", category: "Mars", question: "How much did the Sojourner rover weigh?", options: ["3.5 kg", "11.5 kg", "25 kg", "180 kg"], answer: "11.5 kg", explanation: "Sojourner weighed 11.5 kg — roughly the size of a microwave oven." },
  { id: 64, type: "multiple", category: "Mars", question: "Curiosity rover landed in which Martian crater?", options: ["Hellas Planitia", "Jezero Crater", "Gale Crater", "Victoria Crater"], answer: "Gale Crater", explanation: "Curiosity landed in Gale Crater on August 6, 2012, using the Sky Crane landing system." },
  { id: 65, type: "multiple", category: "Mars", question: "How much does the Curiosity rover weigh?", options: ["11.5 kg", "180 kg", "899 kg", "1500 kg"], answer: "899 kg", explanation: "Curiosity weighs 899 kg — roughly the mass of a small car." },
  { id: 66, type: "multiple", category: "Mars", question: "What landing system did Curiosity use?", options: ["Airbags", "Retrorockets", "Sky Crane", "Parachute only"], answer: "Sky Crane", explanation: "Curiosity used the revolutionary 'Sky Crane' — a rocket-powered hovering platform that lowered the rover on cables." },

  // ── New Horizons & Pluto ───────────────────────────────────
  { id: 67, type: "multiple", category: "Deep Space", question: "New Horizons flew past Pluto in which year?", options: ["2012", "2013", "2015", "2018"], answer: "2015", explanation: "New Horizons made its closest approach to Pluto on July 14, 2015." },
  { id: 68, type: "multiple", category: "Deep Space", question: "What is Pluto's heart-shaped region officially named?", options: ["Sputnik Planitia / Tombaugh Regio", "Christy Regio", "Boyle Plain", "Charon Basin"], answer: "Sputnik Planitia / Tombaugh Regio", explanation: "The heart-shaped nitrogen ice plain is Tombaugh Regio, named after Pluto's discoverer Clyde Tombaugh." },
  { id: 69, type: "multiple", category: "Deep Space", question: "At what speed was New Horizons launched?", options: ["12,000 km/h", "28,500 km/h", "57,600 km/h", "100,000 km/h"], answer: "57,600 km/h", explanation: "New Horizons was launched at 57,600 km/h — the fastest spacecraft ever launched." },
  { id: 70, type: "multiple", category: "Deep Space", question: "How far from Pluto did New Horizons make its closest approach?", options: ["1,200 km", "5,000 km", "12,500 km", "50,000 km"], answer: "12,500 km", explanation: "New Horizons passed within 12,500 km of Pluto's surface on July 14, 2015." },

  // ── Commercial Spaceflight ─────────────────────────────────
  { id: 71, type: "multiple", category: "Commercial Space", question: "SpaceShipOne won which prize by reaching space twice in two weeks?", options: ["Nobel Prize", "Ansari X Prize", "Breakthrough Prize", "Heinlein Prize"], answer: "Ansari X Prize", explanation: "SpaceShipOne won the $10 million Ansari X Prize in October 2004." },
  { id: 72, type: "multiple", category: "Commercial Space", question: "Who designed SpaceShipOne?", options: ["Elon Musk", "Jeff Bezos", "Burt Rutan", "Richard Branson"], answer: "Burt Rutan", explanation: "Burt Rutan of Scaled Composites designed SpaceShipOne, funded by Paul Allen." },
  { id: 73, type: "multiple", category: "Commercial Space", question: "SpaceX's Crew Dragon first flew astronauts to the ISS in which year?", options: ["2018", "2019", "2020", "2021"], answer: "2020", explanation: "Demo-2 with Bob Behnken and Doug Hurley launched on May 30, 2020." },
  { id: 74, type: "multiple", category: "Commercial Space", question: "Which two astronauts were aboard SpaceX Demo-2?", options: ["Behnken and Hurley", "Koch and Glover", "Wiseman and Hansen", "Glenn and Shepard"], answer: "Behnken and Hurley", explanation: "Bob Behnken and Doug Hurley were the crew of the first operational Crew Dragon mission." },
  { id: 75, type: "multiple", category: "Commercial Space", question: "How much did NASA award SpaceX for Crew Dragon development?", options: ["$500 million", "$1.2 billion", "$2.6 billion", "$5 billion"], answer: "$2.6 billion", explanation: "NASA awarded SpaceX $2.6 billion under the Commercial Crew Transportation Capability program." },

  // ── James Webb Space Telescope ─────────────────────────────
  { id: 76, type: "multiple", category: "Science", question: "When was the James Webb Space Telescope launched?", options: ["July 4, 2021", "October 31, 2021", "December 25, 2021", "January 1, 2022"], answer: "December 25, 2021", explanation: "JWST was launched on Christmas Day, December 25, 2021, from Kourou, French Guiana." },
  { id: 77, type: "multiple", category: "Science", question: "What is the diameter of JWST's primary mirror?", options: ["2.4 meters", "4.5 meters", "6.5 meters", "10 meters"], answer: "6.5 meters", explanation: "JWST's primary mirror is 6.5 meters in diameter, made of 18 gold-coated hexagonal segments." },
  { id: 78, type: "multiple", category: "Science", question: "Where is JWST positioned in space?", options: ["In low Earth orbit", "At the Moon's distance", "At Lagrange point L2", "Halfway to Mars"], answer: "At Lagrange point L2", explanation: "JWST orbits the Sun-Earth L2 Lagrange point, 1.5 million km from Earth." },
  { id: 79, type: "multiple", category: "Science", question: "What type of light does JWST primarily observe?", options: ["Ultraviolet", "Visible light", "Infrared", "X-rays"], answer: "Infrared", explanation: "JWST primarily observes infrared radiation, allowing it to see through dust clouds and very distant, redshifted galaxies." },
  { id: 80, type: "multiple", category: "Science", question: "What is the total cost of the James Webb Space Telescope?", options: ["$1.5 billion", "$4 billion", "$10 billion", "$25 billion"], answer: "$10 billion", explanation: "JWST cost approximately $10 billion, making it the most expensive space science mission ever built." },

  // ── Artemis ────────────────────────────────────────────────
  { id: 81, type: "multiple", category: "Artemis", question: "When did Artemis I launch?", options: ["August 29, 2022", "October 2, 2022", "November 16, 2022", "December 11, 2022"], answer: "November 16, 2022", explanation: "Artemis I launched on November 16, 2022, after multiple earlier scrub attempts." },
  { id: 82, type: "multiple", category: "Artemis", question: "What is the maximum distance Orion reached from Earth during Artemis I?", options: ["250,000 km", "384,000 km", "450,000 km", "600,000 km"], answer: "450,000 km", explanation: "Orion reached a maximum distance of 450,000 km — farther than any human-rated spacecraft." },
  { id: 83, type: "truefalse", category: "Artemis", question: "Artemis I carried a crew of astronauts.", answer: "False", explanation: "Artemis I was an uncrewed test flight. It carried mannequins with sensors to measure radiation." },
  { id: 84, type: "multiple", category: "Artemis", question: "How much thrust does the Space Launch System produce at liftoff?", options: ["3.5 million lbs", "5 million lbs", "7.5 million lbs", "8.8 million lbs"], answer: "8.8 million lbs", explanation: "The SLS Block 1 produces 8.8 million pounds of thrust — more than the Saturn V." },
  { id: 85, type: "multiple", category: "Artemis", question: "Which company built the Human Landing System for Artemis III?", options: ["Blue Origin", "Boeing", "SpaceX", "Northrop Grumman"], answer: "SpaceX", explanation: "SpaceX won the HLS contract to provide a modified Starship as the lunar lander for Artemis III." },

  // ── OSIRIS-REx ─────────────────────────────────────────────
  { id: 86, type: "multiple", category: "Science", question: "Which asteroid did OSIRIS-REx collect samples from?", options: ["Apophis", "Vesta", "Bennu", "Ryugu"], answer: "Bennu", explanation: "OSIRIS-REx touched asteroid Bennu on October 20, 2020 and collected over 70 grams of material." },
  { id: 87, type: "multiple", category: "Science", question: "How much material did OSIRIS-REx return from Bennu?", options: ["Less than 1 gram", "About 5 grams", "More than 70 grams", "500 grams"], answer: "More than 70 grams", explanation: "The OSIRIS-REx capsule delivered more than 70 grams — the largest asteroid sample ever returned to Earth." },
  { id: 88, type: "multiple", category: "Science", question: "When did the OSIRIS-REx capsule land in Utah?", options: ["July 4, 2023", "September 24, 2023", "October 12, 2023", "December 1, 2023"], answer: "September 24, 2023", explanation: "The sample return capsule parachuted to the Utah Test and Training Range on September 24, 2023." },

  // ── General Knowledge ──────────────────────────────────────
  { id: 89, type: "multiple", category: "General", question: "What is the Kármán line — the internationally recognized boundary of space?", options: ["50 km altitude", "80 km altitude", "100 km altitude", "120 km altitude"], answer: "100 km altitude", explanation: "The Kármán line at 100 km altitude is the internationally recognized boundary between Earth's atmosphere and outer space." },
  { id: 90, type: "multiple", category: "General", question: "What does ISS stand for?", options: ["International Spaceship Station", "International Space Station", "Integrated Space System", "Interplanetary Science Station"], answer: "International Space Station", explanation: "ISS stands for International Space Station, in orbit since 1998." },
  { id: 91, type: "multiple", category: "General", question: "Who was the first American to orbit Earth?", options: ["Alan Shepard", "Gus Grissom", "John Glenn", "Scott Carpenter"], answer: "John Glenn", explanation: "John Glenn became the first American to orbit Earth on February 20, 1962, aboard Friendship 7." },
  { id: 92, type: "multiple", category: "General", question: "What is the speed of the ISS in orbit?", options: ["5 km/s", "7.66 km/s", "10 km/s", "15 km/s"], answer: "7.66 km/s", explanation: "The ISS travels at 7.66 km/s, completing 15.5 orbits of Earth per day." },
  { id: 93, type: "multiple", category: "General", question: "Which space telescope confirmed the universe's expansion is accelerating?", options: ["Spitzer", "Chandra", "Hubble", "Compton"], answer: "Hubble", explanation: "Hubble observations of distant supernovae in the 1990s confirmed the accelerating expansion of the universe." },
  { id: 94, type: "multiple", category: "General", question: "What is the name of the rover that landed on Mars in August 2012?", options: ["Sojourner", "Spirit", "Opportunity", "Curiosity"], answer: "Curiosity", explanation: "Curiosity landed in Gale Crater on August 6, 2012 using the Sky Crane system." },
  { id: 95, type: "truefalse", category: "General", question: "Humans have walked on Mars.", answer: "False", explanation: "As of 2024, no human has yet walked on Mars. The first crewed Mars missions are planned for the 2030s–2040s." },
  { id: 96, type: "multiple", category: "General", question: "What element powers most deep-space spacecraft?", options: ["Solar panels", "Nuclear fission", "RTG (Radioisotope Thermoelectric Generator)", "Batteries"], answer: "RTG (Radioisotope Thermoelectric Generator)", explanation: "Spacecraft like Voyager, Cassini, and Curiosity use RTGs that convert heat from radioactive decay into electricity." },
  { id: 97, type: "multiple", category: "General", question: "Who was the first person to travel to space twice?", options: ["Yuri Gagarin", "John Glenn", "Gus Grissom", "Wally Schirra"], answer: "Wally Schirra", explanation: "Wally Schirra became the first person to fly in space three times, and was among the first to fly twice." },
  { id: 98, type: "multiple", category: "General", question: "What is the primary science wavelength of the James Webb Space Telescope?", options: ["X-ray", "Ultraviolet", "Visible", "Infrared"], answer: "Infrared", explanation: "JWST observes in infrared, enabling it to see very distant, redshifted galaxies and through dust clouds." },
  { id: 99, type: "multiple", category: "General", question: "When was Mir de-orbited?", options: ["1998", "1999", "2001", "2003"], answer: "2001", explanation: "Mir was de-orbited on March 23, 2001, splashing into the South Pacific Ocean." },
  { id: 100, type: "multiple", category: "General", question: "Who was the first Black woman to travel to space?", options: ["Mae Jemison", "Jeanette Epps", "Stephanie Wilson", "Joan Higginbotham"], answer: "Mae Jemison", explanation: "Mae Jemison became the first Black woman in space when she flew on STS-47 in September 1992." },

  // ── Astronomy & Physics ────────────────────────────────────
  { id: 101, type: "multiple", category: "Science", question: "How old is the universe according to current scientific consensus?", options: ["4.5 billion years", "7 billion years", "13.8 billion years", "20 billion years"], answer: "13.8 billion years", explanation: "The universe is estimated to be 13.8 billion years old, determined by measurements of the cosmic microwave background." },
  { id: 102, type: "multiple", category: "Science", question: "What is the approximate age of our solar system?", options: ["1 billion years", "4.5 billion years", "8 billion years", "13 billion years"], answer: "4.5 billion years", explanation: "The solar system formed approximately 4.6 billion years ago from a collapsing cloud of gas and dust." },
  { id: 103, type: "truefalse", category: "Science", question: "The speed of light is approximately 300,000 km/s.", answer: "True", explanation: "The speed of light in a vacuum is 299,792,458 m/s — approximately 300,000 km/s." },
  { id: 104, type: "multiple", category: "Science", question: "A light-year is a unit of what?", options: ["Time", "Distance", "Speed", "Mass"], answer: "Distance", explanation: "A light-year is the distance light travels in one year — approximately 9.46 trillion km." },
  { id: 105, type: "multiple", category: "Science", question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], answer: "8", explanation: "Our solar system has 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Pluto was reclassified as a dwarf planet in 2006." },
  { id: 106, type: "multiple", category: "Science", question: "What is the largest planet in our solar system?", options: ["Saturn", "Neptune", "Jupiter", "Uranus"], answer: "Jupiter", explanation: "Jupiter is the largest planet in the solar system, with a diameter of about 140,000 km." },
  { id: 107, type: "multiple", category: "Science", question: "Which planet is known for its extensive ring system?", options: ["Jupiter", "Uranus", "Neptune", "Saturn"], answer: "Saturn", explanation: "Saturn is famous for its spectacular ring system, made primarily of ice and rock." },
  { id: 108, type: "multiple", category: "Science", question: "What is the closest star to our solar system?", options: ["Barnard's Star", "Proxima Centauri", "Sirius", "Vega"], answer: "Proxima Centauri", explanation: "Proxima Centauri, part of the Alpha Centauri system, is the closest star at 4.24 light-years." },
  { id: 109, type: "multiple", category: "Science", question: "What type of object is Pluto classified as?", options: ["Planet", "Moon", "Dwarf planet", "Asteroid"], answer: "Dwarf planet", explanation: "Pluto was reclassified as a dwarf planet by the IAU in 2006." },
  { id: 110, type: "multiple", category: "Science", question: "The dark region of the sky between stars and galaxies is filled with what?", options: ["Nothing at all", "Dark matter and dark energy", "Hot plasma", "Cosmic dust only"], answer: "Dark matter and dark energy", explanation: "The universe is approximately 27% dark matter and 68% dark energy, filling the voids between visible matter." },

  // ── Missions & Firsts ──────────────────────────────────────
  { id: 111, type: "multiple", category: "Firsts", question: "What was the name of the first module of the ISS?", options: ["Unity", "Zarya", "Zvezda", "Destiny"], answer: "Zarya", explanation: "Zarya (Dawn), launched by Russia on November 20, 1998, was the first ISS module." },
  { id: 112, type: "multiple", category: "Firsts", question: "Who was the first American woman in space?", options: ["Mae Jemison", "Shannon Lucid", "Sally Ride", "Valentina Tereshkova"], answer: "Sally Ride", explanation: "Sally Ride became the first American woman in space on STS-7 in June 1983." },
  { id: 113, type: "multiple", category: "Firsts", question: "What was the name of the first American space station?", options: ["Freedom", "Skylab", "Mir", "ISS"], answer: "Skylab", explanation: "Skylab was America's first space station, launched on May 14, 1973." },
  { id: 114, type: "multiple", category: "Firsts", question: "What was the first spacecraft to land on Mars?", options: ["Mariner 9", "Viking 1", "Mars Pathfinder", "Beagle 2"], answer: "Viking 1", explanation: "Viking 1 became the first spacecraft to successfully land on Mars on July 20, 1976." },
  { id: 115, type: "multiple", category: "Firsts", question: "Which mission first photographed the far side of the Moon?", options: ["Luna 1", "Luna 3", "Ranger 7", "Apollo 8"], answer: "Luna 3", explanation: "Soviet Luna 3 photographed the far side of the Moon in October 1959 — the first views ever seen by humans." },
  { id: 116, type: "multiple", category: "Firsts", question: "Mir was launched by which country?", options: ["United States", "European Union", "Soviet Union", "Russia"], answer: "Soviet Union", explanation: "Mir was launched by the Soviet Union on February 20, 1986." },
  { id: 117, type: "multiple", category: "Firsts", question: "How many years did Mir serve in space?", options: ["5 years", "10 years", "15 years", "20 years"], answer: "15 years", explanation: "Mir was operational from 1986 to 2001 — 15 years in orbit." },
  { id: 118, type: "multiple", category: "Firsts", question: "What is the name of the lander system that Curiosity used?", options: ["Airbag system", "Retrorocket lander", "Sky Crane", "Propulsive descent"], answer: "Sky Crane", explanation: "The Sky Crane guided Curiosity to a powered descent and lowered it on cables." },

  // ── Technology & Engineering ───────────────────────────────
  { id: 119, type: "multiple", category: "Technology", question: "What type of propellant did Goddard's 'Nell' rocket use?", options: ["Solid fuel", "LOX and gasoline", "Hydrogen peroxide", "Kerosene only"], answer: "LOX and gasoline", explanation: "Goddard's first rocket used liquid oxygen (LOX) and gasoline as propellants." },
  { id: 120, type: "multiple", category: "Technology", question: "What revolutionary landing system did Pathfinder use?", options: ["Sky Crane", "Retrorockets", "Airbags", "Parachute and legs"], answer: "Airbags", explanation: "Pathfinder used airbags that inflated before impact, bouncing the spacecraft 15 times before rolling to a stop." },
  { id: 121, type: "truefalse", category: "Technology", question: "SpaceX's Crew Dragon uses a touchscreen interface instead of physical switches.", answer: "True", explanation: "Crew Dragon features an advanced touchscreen interface — a major departure from traditional spacecraft controls." },
  { id: 122, type: "multiple", category: "Technology", question: "JWST's primary mirror has how many hexagonal segments?", options: ["12", "15", "18", "24"], answer: "18", explanation: "JWST's mirror is composed of 18 hexagonal gold-coated beryllium segments." },
  { id: 123, type: "multiple", category: "Technology", question: "What does the acronym RTG stand for?", options: ["Reactive Thermal Generator", "Radioisotope Thermoelectric Generator", "Rocket Thrust Gauge", "Radiation Tracking Guide"], answer: "Radioisotope Thermoelectric Generator", explanation: "RTGs convert heat from radioactive decay (usually Pu-238) into electricity for spacecraft." },
  { id: 124, type: "multiple", category: "Technology", question: "The Saturn V rocket was designed primarily for which program?", options: ["Skylab", "Apollo", "Gemini", "Space Shuttle"], answer: "Apollo", explanation: "Saturn V was specifically designed to send Apollo astronauts to the Moon." },
  { id: 125, type: "multiple", category: "Technology", question: "SpaceShipOne used which unique re-entry method?", options: ["Heat shield tiles", "Aerobraking", "Feathering (rotating the tail)", "Water immersion"], answer: "Feathering (rotating the tail)", explanation: "SpaceShipOne used a 'feathering' technique — rotating the tail section to create drag, eliminating the need for a heat shield." },

  // ── Trivia & Fun Facts ─────────────────────────────────────
  { id: 126, type: "multiple", category: "Trivia", question: "Laika was found where before being selected as a cosmonaut?", options: ["A breeding facility", "The streets of Moscow", "A military base", "A zoo"], answer: "The streets of Moscow", explanation: "Laika was a stray dog found on the streets of Moscow and selected for her calm temperament." },
  { id: 127, type: "multiple", category: "Trivia", question: "The Blue Marble photograph of Earth was taken by which mission?", options: ["Apollo 11", "Apollo 15", "Apollo 17", "Hubble"], answer: "Apollo 17", explanation: "The iconic 'Blue Marble' was taken by the Apollo 17 crew on December 7, 1972." },
  { id: 128, type: "truefalse", category: "Trivia", question: "Astronauts grow slightly taller in space.", answer: "True", explanation: "Without gravity compressing the spine, astronauts can grow up to 3 cm taller during long-duration missions." },
  { id: 129, type: "multiple", category: "Trivia", question: "What did astronaut Alan Shepard famously do on the Moon during Apollo 14?", options: ["Planted a tree", "Hit golf balls", "Played harmonica", "Left a peace medal"], answer: "Hit golf balls", explanation: "Alan Shepard used a makeshift club to hit two golf balls on the Moon during Apollo 14." },
  { id: 130, type: "multiple", category: "Trivia", question: "What country launched the first satellite into orbit?", options: ["United States", "France", "Soviet Union", "Germany"], answer: "Soviet Union", explanation: "The Soviet Union launched Sputnik 1 — the first artificial satellite — on October 4, 1957." },
  { id: 131, type: "multiple", category: "Trivia", question: "The ISS completes how many orbits of Earth per day?", options: ["5.5", "10", "15.5", "24"], answer: "15.5", explanation: "The ISS orbits Earth about 15.5 times per day at an altitude of approximately 408 km." },
  { id: 132, type: "truefalse", category: "Trivia", question: "The Space Shuttle could reach speeds of 28,000 km/h in orbit.", answer: "True", explanation: "The Space Shuttle orbited Earth at approximately 28,000 km/h (7.8 km/s)." },
  { id: 133, type: "multiple", category: "Trivia", question: "Who said 'Houston, we have a problem' on Apollo 13?", options: ["Neil Armstrong", "Jim Lovell", "Jack Swigert", "Fred Haise"], answer: "Jim Lovell", explanation: "Though the famous movie line is 'Houston, we have a problem,' the actual quote was said by Jack Swigert and then Jim Lovell: 'Houston, we've had a problem here.'" },
  { id: 134, type: "multiple", category: "Trivia", question: "What was the name of the first US astronaut to orbit Earth?", options: ["Alan Shepard", "Gus Grissom", "John Glenn", "Gordon Cooper"], answer: "John Glenn", explanation: "John Glenn orbited Earth three times on February 20, 1962 aboard Friendship 7." },
  { id: 135, type: "multiple", category: "Trivia", question: "How long did Skylab debris take to re-enter after the station was abandoned?", options: ["1 year", "3 years", "6 years", "10 years"], answer: "6 years", explanation: "Skylab was abandoned in 1973; it re-entered Earth's atmosphere on July 11, 1979 — about 6 years later." },

  // ── Advanced Questions ─────────────────────────────────────
  { id: 136, type: "multiple", category: "Advanced", question: "Salyut 1's only resident crew (Soyuz 11) died how?", options: ["Fire in the station", "Cabin depressurization on re-entry", "Failed docking attempt", "Loss of oxygen supply"], answer: "Cabin depressurization on re-entry", explanation: "A pressure equalization valve accidentally opened during re-entry, depressurizing the cabin and killing all three cosmonauts." },
  { id: 137, type: "multiple", category: "Advanced", question: "The Golden Record aboard Voyager contains greetings in how many languages?", options: ["12", "30", "55", "100"], answer: "55", explanation: "The Golden Record includes greetings spoken in 55 different languages." },
  { id: 138, type: "multiple", category: "Advanced", question: "How long did the full data downlink from New Horizons' Pluto flyby take?", options: ["1 day", "2 months", "16 months", "3 years"], answer: "16 months", explanation: "Due to the vast distance and limited bandwidth, downloading all data from the Pluto flyby took 16 months." },
  { id: 139, type: "multiple", category: "Advanced", question: "The Artemis II mission is a crewed lunar flyby; who leads the crew as commander?", options: ["Buzz Aldrin", "Reid Wiseman", "Christina Koch", "Victor Glover"], answer: "Reid Wiseman", explanation: "Reid Wiseman serves as commander of the Artemis II mission." },
  { id: 140, type: "multiple", category: "Advanced", question: "What is the orbital period of the ISS?", options: ["45 minutes", "72 minutes", "92.65 minutes", "120 minutes"], answer: "92.65 minutes", explanation: "The ISS completes one orbit every 92.65 minutes at about 408 km altitude." },
  { id: 141, type: "multiple", category: "Advanced", question: "Voyager 1 travels at approximately what speed?", options: ["20,000 km/h", "40,000 km/h", "61,500 km/h", "100,000 km/h"], answer: "61,500 km/h", explanation: "Voyager 1 travels at about 61,500 km/h (17 km/s) relative to the Sun." },
  { id: 142, type: "multiple", category: "Advanced", question: "What is OSIRIS-APEX (formerly OSIRIS-REx) heading to after completing its Bennu mission?", options: ["The Moon", "Vesta", "Apophis", "Ceres"], answer: "Apophis", explanation: "After releasing the Bennu samples, OSIRIS-REx was renamed OSIRIS-APEX and redirected to asteroid Apophis." },
  { id: 143, type: "truefalse", category: "Advanced", question: "The SLS rocket produces more thrust than the Saturn V.", answer: "True", explanation: "SLS Block 1 produces 8.8 million pounds of thrust, slightly more than Saturn V's ~7.5 million at liftoff." },
  { id: 144, type: "multiple", category: "Advanced", question: "Curiosity's nuclear power source will function until at least:", options: ["2025", "2030", "the 2030s", "2050"], answer: "the 2030s", explanation: "Curiosity's RTG will provide sufficient power for operations well into the 2030s." },
  { id: 145, type: "multiple", category: "Advanced", question: "What type of ice covers Pluto's mountains according to New Horizons?", options: ["Carbon dioxide ice", "Methane ice", "Water ice", "Nitrogen ice"], answer: "Water ice", explanation: "Pluto's mountains, including the towering peaks in Tombaugh Regio's edges, are made of water ice." },
  { id: 146, type: "multiple", category: "Advanced", question: "Which mission is studying Jupiter's moon Europa for signs of habitability?", options: ["Galileo", "Juno", "Europa Clipper", "New Horizons"], answer: "Europa Clipper", explanation: "NASA's Europa Clipper, launched in 2024, will study Europa's subsurface ocean for habitability." },
  { id: 147, type: "multiple", category: "Advanced", question: "In what year did the Space Shuttle program retire?", options: ["2008", "2010", "2011", "2013"], answer: "2011", explanation: "The final Space Shuttle mission, STS-135, landed on July 21, 2011." },
  { id: 148, type: "multiple", category: "Advanced", question: "Who was the first human to perform a spacewalk?", options: ["Ed White", "Alexei Leonov", "Buzz Aldrin", "Neil Armstrong"], answer: "Alexei Leonov", explanation: "Alexei Leonov performed the first spacewalk (EVA) on March 18, 1965 from Voskhod 2." },
  { id: 149, type: "multiple", category: "Advanced", question: "What is the primary goal of the Artemis III mission?", options: ["Orbit the Moon for 30 days", "Land the first woman on the Moon", "Establish a lunar base", "Collect Moon samples without landing"], answer: "Land the first woman on the Moon", explanation: "Artemis III aims to land the first woman and the next man on the Moon's south pole." },
  { id: 150, type: "multiple", category: "Advanced", question: "The Hubble Space Telescope has an orbital altitude of approximately:", options: ["200 km", "350 km", "547 km", "1000 km"], answer: "547 km", explanation: "Hubble orbits at approximately 547 km above Earth's surface." },
  { id: 151, type: "multiple", category: "Advanced", question: "Which aspect of Sputnik 1 most alarmed Western governments?", options: ["Its scientific instruments", "That it could carry nuclear warheads if the rocket was weaponized", "Its communications capability", "Its cost"], answer: "That it could carry nuclear warheads if the rocket was weaponized", explanation: "The R-7 rocket that launched Sputnik could also carry nuclear warheads to any point on Earth, causing serious alarm in the West." },
  { id: 152, type: "multiple", category: "Advanced", question: "In what year was NASA's NACA predecessor founded?", options: ["1905", "1915", "1920", "1940"], answer: "1915", explanation: "NACA (National Advisory Committee for Aeronautics), NASA's predecessor, was founded in 1915." },
  { id: 153, type: "multiple", category: "Advanced", question: "Who was NASA's first administrator?", options: ["James Webb", "Hugh Dryden", "T. Keith Glennan", "Charles Bolden"], answer: "T. Keith Glennan", explanation: "T. Keith Glennan was NASA's first administrator from 1958 to 1961." },
  { id: 154, type: "multiple", category: "Advanced", question: "New Horizons also flew by which Kuiper Belt Object after Pluto?", options: ["Sedna", "Eris", "Arrokoth (2014 MU69)", "Makemake"], answer: "Arrokoth (2014 MU69)", explanation: "On January 1, 2019, New Horizons flew past Arrokoth (formerly MU69), the most distant object ever explored." },
  { id: 155, type: "multiple", category: "Advanced", question: "What causes the ISS orbit to decay over time?", options: ["Solar wind", "Gravitational pull of the Moon", "Atmospheric drag", "Magnetic field drag"], answer: "Atmospheric drag", explanation: "Even at 408 km altitude, trace amounts of atmosphere create drag, slowly lowering the ISS orbit. It requires periodic reboosts." },
];

// ============================================================
// AI MUSEUM GUIDE KNOWLEDGE BASE
// ============================================================
const AI_KNOWLEDGE = {
  greet: "Welcome to the Online Space Museum! I'm ARIA — your Artificial Research Intelligence Assistant. I can guide you through every historical discovery in our timeline, answer questions about missions and astronauts, navigate to any exhibit, or start the Space Knowledge Challenge. You can also use voice commands! Try saying: 'Tell me about Apollo 11', 'Take me to Sputnik', 'Start the quiz', or 'Who was the first human in space?'",

  keywords: {
    "galileo": "Galileo Galilei dramatically improved the telescope in 1609, achieving 30× magnification. He discovered Jupiter's four largest moons (Io, Europa, Ganymede, Callisto), the phases of Venus, sunspots, and lunar craters — providing the first observational proof of the Copernican heliocentric model. His findings were published in Sidereus Nuncius in 1610.",
    "newton": "Isaac Newton published his Principia Mathematica in 1687, formulating the three laws of motion and the law of universal gravitation. This work unified terrestrial and celestial mechanics, proving the same force governs both falling apples and orbiting planets. It remains the foundation of classical mechanics and orbital trajectory calculations.",
    "goddard": "Robert Goddard launched the world's first liquid-fueled rocket — nicknamed 'Nell' — on March 16, 1926, in Auburn, Massachusetts. It flew for 2.5 seconds and reached 12.5 meters. Goddard held 214 patents related to rocket technology. NASA's Goddard Space Flight Center is named in his honor.",
    "v2": "The German V-2 rocket, designed by Wernher von Braun, became the first man-made object to reach space on October 3, 1942, achieving 84.5 km altitude. Despite its origins as a weapon of war, the V-2's technology directly led to post-war rocketry programs in both the USA and USSR.",
    "sputnik": "Sputnik 1, launched by the Soviet Union on October 4, 1957, was the first artificial satellite to orbit Earth. A 58 cm metal sphere weighing 83.6 kg, it broadcast radio beeps heard worldwide. Its launch shocked Western nations, ignited the Space Race, and directly led to the creation of NASA in 1958.",
    "laika": "Laika was a stray dog from Moscow who became the first living creature to orbit Earth, launched aboard Sputnik 2 on November 3, 1957. There was no plan to return her — she died within hours from overheating. Despite the tragic outcome, her mission proved living organisms could survive the rigors of spaceflight.",
    "nasa": "NASA — the National Aeronautics and Space Administration — was established on October 1, 1958, by President Eisenhower in response to Sputnik. It absorbed NACA (founded 1915) and started with 8,000 employees and a $100 million budget. NASA went on to achieve the Moon landing in 1969 and continues leading global space exploration.",
    "gagarin": "Yuri Gagarin became the first human in space on April 12, 1961, aboard Vostok 1, completing one orbit in 108 minutes. His famous exclamation 'Poyekhali!' (Let's go!) became iconic. Gagarin never flew in space again and was killed in a MiG-15 training crash on March 27, 1968. April 12 is celebrated worldwide as Yuri's Night.",
    "tereshkova": "Valentina Tereshkova was the first woman in space, flying Vostok 6 on June 16, 1963. A textile worker and amateur parachutist before her cosmonaut selection, she orbited Earth 48 times over nearly 3 days. Her call sign was 'Chaika' (Seagull). She remains the only woman to have flown a solo spaceflight.",
    "spacewalk": "The first spacewalk was performed by Soviet cosmonaut Alexei Leonov on March 18, 1965 from Voskhod 2, lasting 12 minutes and 9 seconds. His suit inflated dangerously and he had to bleed pressure to re-enter the airlock — a near-fatal incident kept secret for decades. Ed White performed the first American EVA three months later.",
    "apollo 11": "Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong was first to step onto the surface with: 'That's one small step for man, one giant leap for mankind.' Buzz Aldrin followed 20 minutes later. Michael Collins orbited above. They collected 21.55 kg of samples and returned safely July 24. It took 400,000 people to make it happen.",
    "moon landing": "Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong was first to step onto the surface. The mission required 400,000 engineers and technicians. The Apollo program (Apollo 11–17) landed 12 astronauts on the Moon, with the last moonwalkers departing in December 1972. Apollo 17's Gene Cernan was the final human on the Moon.",
    "armstrong": "Neil Armstrong was the commander of Apollo 11 and the first human to walk on the Moon on July 20, 1969. Before Apollo, he flew the X-15 rocket plane and Gemini 8. His famous words upon stepping onto the Moon — 'That's one small step for man, one giant leap for mankind' — are among the most famous in history.",
    "aldrin": "Buzz Aldrin was the lunar module pilot of Apollo 11 and the second human to walk on the Moon, stepping onto the surface about 20 minutes after Neil Armstrong. He famously described the lunar surface as 'magnificent desolation.' After returning from the Moon, Aldrin struggled with depression and alcoholism before becoming an advocate for Mars exploration.",
    "salyut": "Salyut 1, launched April 19, 1971, was the world's first space station. Tragically, its only resident crew (Soyuz 11) were killed on re-entry when a pressure valve opened, depressurizing the descent module. All three cosmonauts — Dobrovolsky, Patsayev, and Volkov — died. They remain the only humans known to have died in space.",
    "apollo 17": "Apollo 17, launched December 7, 1972, was the final crewed Moon landing. Commander Gene Cernan and geologist Harrison Schmitt spent 75 hours on the lunar surface, collecting 110.5 kg of samples. Cernan's farewell words: 'We leave as we came and, God willing, as we shall return.' The famous Blue Marble photograph was taken during this mission.",
    "skylab": "Skylab was the USA's first space station, launched May 14, 1973 from a converted Saturn V stage. Despite launch damage, heroic astronaut repairs saved it. Three crews conducted thousands of experiments, with the longest mission lasting 84 days. Skylab re-entered Earth's atmosphere on July 11, 1979, with debris landing in Western Australia.",
    "voyager": "Voyager 1, launched September 5, 1977, is humanity's most distant spacecraft — over 23 billion km from Earth. It discovered active volcanoes on Jupiter's moon Io, revealed Saturn's ring structure, and in 2012 became the first object to enter interstellar space. It carries the Golden Record: a message in 55 languages with music and 115 images.",
    "space shuttle": "The Space Shuttle program flew 135 missions from 1981 to 2011. Columbia's STS-1 launched on April 12, 1981 — exactly 20 years after Gagarin's flight. The fleet deployed Hubble, built the ISS, and achieved countless firsts. Two shuttles — Challenger (1986) and Columbia (2003) — were lost in accidents, killing 14 astronauts.",
    "mir": "Mir was the first modular space station, launched February 20, 1986 by the Soviet Union. It operated for 15 years, hosting 28 long-duration expeditions. Cosmonaut Valeri Polyakov spent 437 consecutive days aboard — a record. Mir was de-orbited in 2001 and splashed into the South Pacific. The Shuttle-Mir program was a key precursor to the ISS.",
    "hubble": "Launched April 24, 1990, the Hubble Space Telescope revolutionized astronomy despite an initial mirror flaw fixed in 1993. Orbiting at 547 km, it has made over 1.5 million observations, helped determine the universe's age (13.8 billion years), confirmed its accelerating expansion, and contributed to 19,000+ scientific papers. It captured iconic images like the Pillars of Creation.",
    "mars pathfinder": "Mars Pathfinder landed on Mars on July 4, 1997, deploying Sojourner — the first wheeled vehicle on another planet. Using a novel airbag landing, it returned 16,000 images and 2.3 billion bits of data. Sojourner weighed just 11.5 kg and traveled about 100 meters. The $280M mission reignited public excitement about Mars exploration.",
    "iss": "The International Space Station began assembly in November 1998 and has been continuously inhabited since November 2000. Spanning 109 meters and weighing 420 tonnes, it orbits at 408 km. A joint project of 15 nations, the ISS has hosted 270+ people from 20 countries and is the most complex engineering project in human history.",
    "spaceshipone": "SpaceShipOne became the first privately funded spacecraft to reach space on June 21, 2004. Designed by Burt Rutan, funded by Paul Allen. In October 2004, it won the $10 million Ansari X Prize by reaching 100 km altitude twice within two weeks. Its success launched the commercial spaceflight industry.",
    "new horizons": "New Horizons, launched January 19, 2006 at 57,600 km/h, flew past Pluto on July 14, 2015, revealing a complex world with mountains, nitrogen glaciers, and a thin atmosphere. It passed within 12,500 km and returned 6.25 GB of data over 16 months. It then flew past Arrokoth (MU69) in 2019 — the most distant object ever explored.",
    "pluto": "Pluto was the last major unexplored body in our solar system until New Horizons arrived in 2015. Images revealed: water-ice mountains 3,500 m high, nitrogen ice plains (Tombaugh Regio — the 'heart'), and a thin, layered atmosphere. Pluto has five moons, with Charon being half its size. It was reclassified as a dwarf planet in 2006.",
    "curiosity": "Curiosity landed in Gale Crater on August 6, 2012, using the revolutionary Sky Crane landing system. Weighing 899 kg with 10 instruments, it has driven 28+ km and made its greatest discovery: ancient Mars was habitable — rivers and lakes existed in Gale Crater. Its RTG nuclear power will keep it operational into the 2030s.",
    "crew dragon": "SpaceX's Crew Dragon made its first crewed flight on May 30, 2020, carrying Bob Behnken and Doug Hurley to the ISS — the first orbital crewed launch from US soil since 2011. NASA awarded SpaceX $2.6 billion to develop it. The capsule features a touchscreen interface and is fully reusable.",
    "james webb": "The James Webb Space Telescope, launched Christmas Day 2021, is the most powerful space telescope ever built. Its 6.5 m infrared mirror, positioned at L2 (1.5 million km away), can see to within 200 million years of the Big Bang. JWST has already revolutionized our understanding of early galaxies, stellar nurseries, and exoplanet atmospheres.",
    "jwst": "The James Webb Space Telescope (JWST), launched December 25, 2021, has a 6.5 m infrared mirror at L2, 1.5 million km from Earth. Its $10 billion cost involved 14 countries. JWST can detect the heat of a bumblebee at the Moon's distance. It's studying the earliest galaxies, exoplanet atmospheres, and stellar nurseries with unprecedented clarity.",
    "artemis": "NASA's Artemis program is humanity's return to the Moon. Artemis I (November 2022) successfully flew Orion uncrewed to 450,000 km — farther than any human-rated spacecraft. Artemis II will carry four astronauts on a lunar flyby. Artemis III aims to land the first woman and next man on the Moon's south pole, using SpaceX Starship as the lander.",
    "osiris-rex": "OSIRIS-REx launched September 8, 2016 and touched asteroid Bennu in October 2020 using a 'touch-and-go' sample collection. On September 24, 2023, its capsule returned to Earth in Utah containing more than 70 grams — the largest asteroid sample ever returned. The spacecraft, renamed OSIRIS-APEX, continues to asteroid Apophis.",
    "bennu": "Bennu is a carbon-rich asteroid about 500 meters in diameter in an orbit that occasionally crosses Earth's path. OSIRIS-REx studied it extensively before collecting 70+ grams of surface material in 2020. Bennu's surface was found to be surprisingly loose and porous. Analysis of its samples may reveal organic molecules from the early solar system.",
    "first human": "Yuri Gagarin was the first human in space. He flew aboard Vostok 1 on April 12, 1961, completing one orbit of Earth in 108 minutes. His famous words before launch were 'Poyekhali!' (Let's go!). He was 27 years old and orbited at an altitude of 327 km. He died in a MiG-15 training accident on March 27, 1968.",
    "first woman": "Valentina Tereshkova was the first woman in space. She flew Vostok 6 from June 16–19, 1963, completing 48 orbits. Before her selection, she was a textile factory worker and amateur parachutist. Her call sign was 'Chaika' (Seagull). She remains the only woman to have flown a solo spaceflight.",
    "what happened in 1969": "1969 was one of the greatest years in human history. On July 20, Neil Armstrong and Buzz Aldrin landed on the Moon during Apollo 11 — humanity's first lunar landing. Armstrong was first to set foot on the surface. The mission collected 21.55 kg of lunar samples. Michael Collins orbited above. They returned safely on July 24.",
    "quiz": "The Space Knowledge Challenge is a dynamic quiz that randomly selects 30 questions from our bank of 150+. Questions cover all eras from Galileo to JWST, including multiple choice, true/false, and more. You can scroll down to find the quiz, or I can take you directly to it. At the end you'll see your score, grade, and detailed explanations!",
    "solar system": "Our solar system contains 8 planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune), 5 recognized dwarf planets (Pluto, Eris, Haumea, Makemake, Ceres), hundreds of moons, millions of asteroids, and billions of comets. It formed about 4.6 billion years ago and is approximately 287 billion km across (out to the Oort Cloud).",
    "black hole": "Black holes are regions of spacetime where gravity is so strong that nothing — not even light — can escape. They form when massive stars collapse at the end of their lives. The Event Horizon Telescope produced the first image of a black hole (M87*) in 2019. Supermassive black holes lurk at the center of most galaxies, including our Milky Way (Sagittarius A*).",
    "mars": "Mars is the fourth planet from the Sun and the most explored planet after Earth. It has two small moons (Phobos and Deimos), the tallest volcano in the solar system (Olympus Mons, 21 km high), and ancient evidence of liquid water. Current missions: Curiosity rover, Perseverance rover, Ingenuity helicopter, and several orbiters. Crewed missions are planned for the 2030s–2040s.",
  },

  navigation: {
    "apollo 11": "apollo-11",
    "moon landing": "apollo-11",
    "sputnik": "sputnik-1",
    "gagarin": "gagarin",
    "first human": "gagarin",
    "tereshkova": "tereshkova",
    "first woman": "tereshkova",
    "spacewalk": "first-spacewalk",
    "leonov": "first-spacewalk",
    "hubble": "hubble",
    "curiosity": "curiosity-rover",
    "james webb": "james-webb",
    "jwst": "james-webb",
    "voyager": "voyager-1",
    "artemis": "artemis-1",
    "iss": "iss",
    "space station": "iss",
    "mir": "mir",
    "skylab": "skylab",
    "galileo": "galileo-telescope",
    "newton": "newton-principia",
    "goddard": "goddard-rocket",
    "v2": "v2-rocket",
    "laika": "laika",
    "nasa": "nasa-founded",
    "crew dragon": "crew-dragon",
    "spacex": "crew-dragon",
    "new horizons": "new-horizons",
    "pluto": "new-horizons-pluto",
    "osiris": "osiris-rex",
    "bennu": "osiris-rex",
    "shuttle": "space-shuttle",
    "columbia": "space-shuttle",
    "salyut": "salyut-1",
    "pathfinder": "mars-pathfinder",
    "sojourner": "mars-pathfinder",
    "spaceshipone": "spaceshipone",
  }
};

// ============================================================
// ACHIEVEMENTS
// ============================================================
const ACHIEVEMENTS = [
  { id: "first-visit", icon: "🚀", title: "Blast Off!", description: "Visited the museum for the first time", condition: "visit" },
  { id: "moon-walker", icon: "👟", title: "Moon Walker", description: "Read the Apollo 11 exhibit", condition: "exhibit:apollo-11" },
  { id: "astronaut", icon: "👨‍🚀", title: "Astronaut", description: "Read 5 or more timeline exhibits", condition: "exhibits:5" },
  { id: "rocket-scientist", icon: "🔬", title: "Rocket Scientist", description: "Completed the Space Quiz", condition: "quiz-complete" },
  { id: "historian", icon: "📚", title: "Space Historian", description: "Viewed 15 or more timeline events", condition: "exhibits:15" },
  { id: "galaxy-explorer", icon: "🌌", title: "Galaxy Explorer", description: "Used an interactive simulation", condition: "simulation" },
  { id: "perfect-score", icon: "⭐", title: "Perfect Score", description: "Scored 100% on the Space Quiz", condition: "quiz-perfect" },
  { id: "master-of-space", icon: "🏆", title: "Master of Space", description: "Scored above 80% on the quiz", condition: "quiz-80" },
  { id: "bookmarker", icon: "🔖", title: "Curator", description: "Bookmarked your first exhibit", condition: "bookmark" },
  { id: "ai-chat", icon: "🤖", title: "Mission Control", description: "Chatted with ARIA the AI Guide", condition: "ai-chat" },
  { id: "night-owl", icon: "🦉", title: "Night Owl", description: "Visited after 10 PM local time", condition: "time:night" },
  { id: "completionist", icon: "🎯", title: "Completionist", description: "Viewed every single exhibit", condition: "exhibits:all" },
];

// ============================================================
// FUN FACTS
// ============================================================
const FUN_FACTS = [
  "If you could drive a car to space at highway speed, it would take about an hour to get there.",
  "A day on Venus is longer than a year on Venus — it rotates so slowly.",
  "The Sun contains 99.86% of all mass in the solar system.",
  "Light from the Sun takes about 8 minutes 20 seconds to reach Earth.",
  "Saturn could float in water — it's less dense than H₂O.",
  "One million Earths could fit inside the Sun.",
  "Astronauts grow up to 3 cm taller in space due to spinal decompression.",
  "The International Space Station travels at 7.66 km/s — faster than a bullet.",
  "The footprints left by Apollo astronauts will remain on the Moon for millions of years (no wind).",
  "Neutron stars can spin up to 716 times per second.",
  "Olympus Mons on Mars is 3× taller than Mount Everest.",
  "The Milky Way galaxy contains between 100–400 billion stars.",
  "There are more stars in the universe than grains of sand on all Earth's beaches.",
  "Voyager 1's radio signals, traveling at the speed of light, take over 22 hours to reach Earth.",
  "The first emoji sent from space was a 😊 by Japanese astronaut Soichi Noguchi in 2010.",
  "It rains diamonds on Neptune and Uranus (carbon compressed by extreme pressure).",
  "The largest known structure in the universe is the Hercules-Corona Borealis Great Wall — 10 billion light-years across.",
  "Black holes don't suck — they just have extreme gravity like any massive object.",
  "Cold welding happens in space: two pieces of metal touching can permanently bond without solder.",
  "There are more possible chess games than atoms in the observable universe.",
];

// ============================================================
// MUSEUM STATS
// ============================================================
const MUSEUM_STATS = {
  totalEvents: 35,
  timespan: "415 years (1609–2024+)",
  quizQuestions: 155,
  interactiveElements: 10,
  countries: 30,
  astronauts: 600,
  missions: 150,
  discoveries: 200,
};

// ============================================================
// PLANET DATA (for Solar System simulator)
// ============================================================
const PLANET_DATA = [
  { name: "Mercury", radius: 4, color: "#b5b5b5", orbitRadius: 80, speed: 4.787, period: 88, diameter: "4,879 km", dayLength: "1,408 hours", moons: 0, description: "Closest planet to the Sun, with extreme temperature swings." },
  { name: "Venus", radius: 7, color: "#e8cda0", orbitRadius: 120, speed: 3.502, period: 225, diameter: "12,104 km", dayLength: "5,832 hours", moons: 0, description: "Hottest planet due to runaway greenhouse effect." },
  { name: "Earth", radius: 7.5, color: "#4fa3e0", orbitRadius: 165, speed: 2.978, period: 365, diameter: "12,742 km", dayLength: "24 hours", moons: 1, description: "Our home — the only known planet with life." },
  { name: "Mars", radius: 5, color: "#c1440e", orbitRadius: 215, speed: 2.407, period: 687, diameter: "6,779 km", dayLength: "24.6 hours", moons: 2, description: "The Red Planet — target of future human missions." },
  { name: "Jupiter", radius: 18, color: "#c88b3a", orbitRadius: 290, speed: 1.307, period: 4333, diameter: "139,820 km", dayLength: "9.9 hours", moons: 95, description: "Largest planet — a gas giant with the Great Red Spot." },
  { name: "Saturn", radius: 15, color: "#e4d191", orbitRadius: 365, speed: 0.969, period: 10759, diameter: "116,460 km", dayLength: "10.7 hours", moons: 146, description: "Famous for its spectacular ring system." },
  { name: "Uranus", radius: 11, color: "#7de8e8", orbitRadius: 425, speed: 0.681, period: 30687, diameter: "50,724 km", dayLength: "17.2 hours", moons: 27, description: "An ice giant that rotates on its side." },
  { name: "Neptune", radius: 10, color: "#3f54ba", orbitRadius: 480, speed: 0.543, period: 60190, diameter: "49,244 km", dayLength: "16.1 hours", moons: 16, description: "The farthest planet, with the fastest winds in the solar system." },
];

// Export all data
if (typeof module !== 'undefined') {
  module.exports = { TIMELINE_EVENTS, QUIZ_BANK, AI_KNOWLEDGE, ACHIEVEMENTS, FUN_FACTS, MUSEUM_STATS, PLANET_DATA };
}

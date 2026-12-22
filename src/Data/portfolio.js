import forge from '../Resources/Images/projects/forge.webp';
import forgePhone from '../Resources/Images/projects/forge-phone.webp';
import forgeSmall from '../Resources/Images/projects/forge-small.webp';
import driveAware from '../Resources/Images/projects/drive-aware.webp';
import openMind from '../Resources/Images/projects/open-mind.webp';
import secureKicks from '../Resources/Images/projects/secure-kicks.webp';
import encrypterizer from '../Resources/Images/projects/encrypterizer.webp';
import ufc from '../Resources/Images/projects/ufc-stats.webp';
import elo from '../Resources/Images/projects/elo-engineer.webp';
import bitNByte from '../Resources/Images/projects/bitnbyte.webp';
import wizard from '../Resources/Images/projects/little-wizard.webp';
import boxing from '../Resources/Images/projects/boxing.webp';

// To add a project: add an entry here. `category` must be one of the filters after "All".
// Pictures are 16:10, ideally 1120x700. Any other shape is cropped from the bottom or the sides.
// `inLab` links to a machine in src/Data/lab.js, for projects with no public site or code.
// `featured` gives one project the large card at the top. `phone` is its second picture, and `small` (700x520)
// replaces both on phones. `note` takes the place of the links when there is nothing to open.
export const filters = ['All', 'Software', 'Games'];

export const portfolioProjects = [
  { id: 'forge', featured: true, title: 'Forge', category: 'Software', context: 'Personal project', description: 'A fitness tracker I host on my own server. It logs meals, workouts and body weight, pulls in Apple Health data, and has an AI coach that runs on a local model.', tech: ['Python', 'FastAPI', 'PostgreSQL', 'JavaScript', 'Local LLM'], image: forge, phone: forgePhone, small: forgeSmall, inLab: 'proxmox' },
  { id: 'open-mind', title: 'Open Mind', category: 'Software', context: 'ConHacks 2025 hackathon', description: 'A chat app built in C and C++ with a threaded TCP server and a Raylib interface. Our team made it for the UN goal on peace and justice.', tech: ['C', 'C++', 'TCP/IP', 'Multithreading', 'Raylib'], image: openMind, github: 'https://github.com/nathancecixx/OpenMind' },
  { id: 'secure-kicks', title: 'Secure Kicks', category: 'Software', context: 'Second-year project', description: 'A sneaker store running on a web server I wrote in C++ with CROW. I built it to learn how REST APIs work at a low level and how to do backend development properly. It runs in Docker and builds with CMake.', tech: ['C++', 'CROW', 'Docker', 'CMake', 'JavaScript'], image: secureKicks, github: 'https://github.com/Nathancecixx/SecureKicks' },
  { id: 'drive-aware', title: 'Drive Aware', category: 'Software', context: 'Class team project', description: 'A mobile app that tracks driving habits, built with classmates. React Native on the front, a Python and Flask API with SQLite behind it. We ran it in sprints on Azure Boards.', tech: ['React Native', 'Python', 'Flask', 'SQLite'], image: driveAware, github: 'https://github.com/Nathancecixx/Group5F24Backend' },
  { id: 'encrypterizer', title: 'Encrypterizer', category: 'Software', context: 'First-year project', description: 'A command-line file encryption tool built with three teammates. We wrote the tests first and built it one module at a time.', tech: ['C', 'C++', 'Unit testing'], image: encrypterizer, github: 'https://github.com/Nathancecixx/Encrypterizer' },
  { id: 'elo-engineer', title: 'Elo Engineer', category: 'Software', context: 'Personal project', description: 'A Discord bot for gaming servers with player stats, music playback and a squad builder.', tech: ['Python', 'discord.py'], image: elo, github: 'https://github.com/Nathancecixx/EloEngineer' },
  { id: 'ufc-stats', title: 'UFC Stats Hub', category: 'Software', context: 'Personal project', description: 'A site for UFC fighter stats and upcoming events. React and Material UI, pulling data from a REST API.', tech: ['React', 'Material UI', 'REST API'], image: ufc, website: 'https://ufc.nathanceci.com/' },
  { id: 'boxing', title: 'PingPong Boxing', category: 'Games', context: 'VARLab game\u00a0jam, winter\u00a02025', description: 'Ping pong crossed with boxing, in VR. Built with a team in Unity, C# and Blender.', tech: ['Unity', 'C#', 'Blender'], image: boxing, note: 'Needs a VR headset' },
  { id: 'little-wizard', title: 'Little Wizard', category: 'Games', context: 'VARLab game\u00a0jam, fall\u00a02024', description: 'A four-day jam with six classmates. I was the only one who had used Godot before, so I got the team up to speed on it.', tech: ['Godot', 'GDScript', 'Aseprite'], image: wizard, website: 'https://nathanceci.itch.io/little-wizard', websiteLabel: 'Play on itch.io' },
  { id: 'bitnbyte', title: 'BitNByte', category: 'Games', context: 'VARLab game\u00a0jam, winter\u00a02024', description: 'My first game jam. Nine of us learned Godot from scratch and shipped a game in four days.', tech: ['Godot', 'GDScript', 'C#'], image: bitNByte, website: 'https://gareth-simplestudios.itch.io/bit-and-byte', websiteLabel: 'Play on itch.io' },
];

// Public roster and alumni records from the current website.
const teamMembers = [
    {
      id: 1,
      name: 'Shaunak Purkayastha',
      role: 'Team Leader',
      tag: 'leader',
      image: '/portraits/8b72badab0b0bd34.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/shaunakpurkayastha/?originalSubdomain=in',
        email: 'shaunakp1709@gmail.com'
      }
    },
    {
      id: 2,
      name: 'Anushka Prabhutendolkar',
      role: 'Team Manager',
      tag: 'leader',
      image: '/portraits/cfee0657f88ee71a.webp',
      socials: {
        github: 'https://github.com/asprcode',
        email: 'anushkaprabhutendolkar@gmail.com'
      }
    },
    {
      id: 3,
      name: 'Shaurya Mittal',
      role: 'Head of Aerodynamics',
      tag: 'aero',
      image: '/portraits/db10ef3ac7faa153.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/shaurya-mittal-744483291/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        github: 'https://github.com/extorc',
        email: 'mittalshaurya003@gmail.com'
      }
    },
    {
      id: 4,
      name: 'Samrudh Raja',
      role: 'Head of Recovery',
      tag: 'aero',
      image: '/portraits/8c549e08473ba259.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/samrudh-raja-53657728b/',
        email: 'samrudh2204@gmail.com'
      }
    },
    {
      id: 5,
      name: 'Sanskruti Ginde',
      role: 'Head of Avionics',
      tag: 'avionics',
      image: '/portraits/3d62eb137669da26.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/sanskruti-ginde-a512602b2/',
        email: 'sanskrutiginde@gmail.com'
      }
    },
    {
      id: 6,
      name: 'Dhruv Phalod',
      role: 'Head of Ground Systems',
      tag: 'avionics',
      image: '/portraits/77bac91350f3e45a.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/dhruv-phalod-b75a51282/',
        github: 'https://github.com/D-Coder-42',
        email: 'dhruvphalod@gmail.com'
      }
    },
    {
      id: 7,
      name: 'Krishanu Dey',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/fcfe598806fc86d0.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/krishanu-dey-976892275/',
        github: 'https://github.com/krishanu-170605',
        email: 'krishanu.170605@gmail.com'
      }
    },
    {
      id: 8,
      name: 'Shawn Chris D Silva',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/e0cbe429e3978e49.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/shawn-chris-d-silva-12960a20b/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        github: 'https://github.com/sirdeeznuts',
        email: 'shawnchris100@gmail.com'
      }
    },
    {
      id: 9,
      name: 'Vanshdeep Trivedi',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/abf55ab7f54f6f9e.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/vanshdeep-trivedi-8108ab288/',
        github: 'https://github.com/Vel0c1ty04',
        email: 'vanshd.trivedi04@gmail.com'
      }
    },
    {
      id: 10,
      name: 'Mutra Sai Tharun',
      role: 'Head of Payload',
      tag: 'payload',
      image: '/portraits/6cef1c39bcfc63a0.webp',
      socials: {
        github: 'https://github.com/Tharun22122005',
        email: 'mst.tharun39@gmail.com'
      }
    },
    {
      id: 11,
      name: 'Adi Narayan',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/46cec68f902645ff.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/adi-narayan-059ab8241/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        github: 'https://github.com/Adi-Narayan',
        email: 'adinarayanrs777@gmail.com'
      }
    },
    {
      id: 12,
      name: 'Rudra Rajpurohit',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/20dae25da9be2518.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/rajrudra06?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        github: 'https://github.com/RajRudra06',
        email: 'rudrarajpurohit06@gmail.com'
      }
    },
    {
      id: 13,
      name: 'Dhruv Jadhav',
      role: 'Head of Propulsion',
      tag: 'propulsion',
      image: '/portraits/c0adb9eeb249b256.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/dhruv-jadhav/',
        github: 'https://github.com/dhruv-jadhav',
        email: 'dhruvjadhav225@gmail.com'
      }
    },
    {
      id: 14,
      name: 'Varun PV',
      role: 'Senior Member',
      tag: 'propulsion',
      image: '/portraits/f826310273b3e0bf.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/varun-pv-91b20628a',
        email: 'varunpv44@gmail.com'
      }
    },
    {
      id: 15,
      name: 'Tushit Chatterjee',
      role: 'Head of Structures',
      tag: 'structures',
      image: '/portraits/f81741550d83eb62.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/tushitchatterjee/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        email: 'tushitchatterjee1@gmail.com'
      }
    },
    {
      id: 16,
      name: 'Avnish Kaur',
      role: 'Senior Member',
      tag: 'structures',
      image: '/portraits/6d4125c8f1c7dd28.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/avnish-kaur-77984a211/',
        email: 'kauravnish28@gmail.com'
      }
    },
    {
      id: 17,
      name: 'Vedant Totla',
      role: 'Head of Management',
      tag: 'management',
      image: '/portraits/b6b341858eb68999.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/vedant-totla-51a629223/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        email: 'totla.vedant1@gmail.com'
      }
    },
    {
      id: 18,
      name: 'Swaraa Sule',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/a0ed26fe163acaa3.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/swaraa-sule-814975228/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        email: 'swaraasule@gmail.com'
      }
    },
    {
      id: 19,
      name: 'Aayush Sinha',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/fccfa6018f2cffb7.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/aayush-sinha-64a631202/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        email: 'sinha.aayush.aayush@gmail.com'
      }
    },
    {
      id: 20,
      name: 'Shubhendu Arya',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/d9efadeec741559d.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/shubhendu-arya-003041338/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        email: 'Shubhenduarya96@gmail.com'
      }
    },
    {
      id: 21,
      name: 'Prasanna K',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/9f761a0ac1526427.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/prasanna-bhat-b259ba285/',
        github: 'https://github.com/Prasannakbhat123',
        email: 'prasannabhat345@gmail.com'
      }
    },
    {
      id: 22,
      name: 'Adithya M Adiga',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/e0030f64c0595010.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/adithya-adiga-0b69a61ab/',
        github: 'https://github.com/adithya1107',
        email: 'adigaadithya70@gmail.com'
      }
    },
    {
      id: 23,
      name: 'Dr. Srinivas G',
      role: 'Faculty Advisor',
      tag: 'advisor',
      image: '/portraits/9392f7a912e4c446.webp',
      socials: {
        linkedin: 'https://www.linkedin.com/in/srinivas-g-2652a341/?originalSubdomain=in',
        email: 'srinivas.g@manipal.edu'
      }
    },
    {
      id: 24,
      name: 'Jenna Ann Sonali Sreshta Shetty',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/64c130b5432e8726.webp',
      socials: {
        email: 'jenxtra06@gmail.com',
        github: 'https://github.com/JENX-5'
      }
    },
    {
      id: 25,
      name: 'Dev Sharma',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/e2ab52d36c0e12d2.webp',
      socials: {
        email: 'devsharma.techinnovate@gmail.com',
        linkedin: 'https://www.linkedin.com/in/dev-sharma-092447316/',
        github: 'https://github.com/DevSharma1903'
      }
    },
    {
      id: 26,
      name: 'Yash Patidar',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/430abb998a397960.webp',
      socials: {
        email: 'yashpatidar0718@gmail.com',
        linkedin: 'https://linkedin.com/in/pashyatidar/',
        github: 'https://github.com/pashyatidar'
      }
    },
    {
      id: 27,
      name: 'Mytreya Badampudi',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/00b37acac6661dd1.webp',
      socials: {
        email: 'badampudimytreya@gmail.com',
        linkedin: 'https://www.linkedin.com/in/mytreya-badampudi',
        github: 'https://github.com/BadampudiMytreya'
      }
    },
    {
      id: 28,
      name: 'Keshav Harikrishnan Nambiar',
      role: 'Senior Member',
      tag: 'propulsion',
      image: '/portraits/91beee7fea6321d4.webp',
      socials: {
        email: 'keshavnambiar2617@gmail.com',
        linkedin: 'https://www.linkedin.com/in/keshav-h-nambiar-752165264'
      }
    },
    {
      id: 29,
      name: 'Deepshikha Sarangi',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/7c16077b68474f86.webp',
      socials: {
        email: 'deepshikhasarangi13@gmail.com',
        github: 'https://github.com/deepshikhasarangi'
      }
    },
    {
      id: 30,
      name: 'Rishit Kulkarni',
      role: 'Head of Avionics',
      tag: 'avionics',
      image: '/portraits/defb119c11c23f5f.webp',
      socials: {
        email: 'kulkarnirishit26@gmail.com',
        linkedin: 'https://www.linkedin.com/in/rishit-kulkarni-406018317/',
        github: 'https://github.com/rishitkulkarni'
      }
    },
    {
      id: 31,
      name: 'Anshul Sekuri',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/783424394d797e4e.webp',
      socials: {
        email: 'anshul.sekuri@gmail.com',
        linkedin: 'https://www.linkedin.com/in/anshul-sekuri-10b3b02b6/',
        github: 'https://github.com/SpxceMan'
      }
    },
    {
      id: 32,
      name: 'Sai Srinivas Subramanyam Kipu',
      role: 'Senior Member',
      tag: 'structures',
      image: '/portraits/3959f0815b299519.webp',
      socials: {
        email: 'sairileck454@gmail.com',
        linkedin: 'https://www.linkedin.com/in/sai-srinivas-kaipa-745961375/?originalSubdomain=in'
      }
    },
    {
      id: 33,
      name: 'Prisha Banerjee',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/59d13cf4dce962f6.webp',
      socials: {
        email: 'prishaban09@gmail.com',
        linkedin: 'https://www.linkedin.com/in/prisha-banerjee-4138321ba/'
      }
    },
    {
      id: 34,
      name: 'Tejaswinee Mahendra Gunjal',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/fba6dfab3b65ecd4.webp',
      socials: {
        email: 'tejaswinee2609@gmail.com',
        linkedin: 'https://www.linkedin.com/in/tejaswinee-gunjal-316055346/',
        github: 'https://github.com/tejaswinee2609'
      }
    },
    {
      id: 35,
      name: 'Sanyukta Dutta',
      role: 'Team Manager',
      tag: 'leader',
      image: '/portraits/d5320f8e369201db.webp',
      socials: {
        email: 'sanyukta.dutta.05@gmail.com',
        linkedin: 'https://www.linkedin.com/in/sanyukta-dutta-312259329/',
        github: 'https://github.com/sanyuktadutta'
      }
    },
    {
      id: 36,
      name: 'Arya Chatterjee',
      role: 'Senior Member',
      tag: 'management',
      image: '/portraits/b2fb16c99bfaf67a.webp',
      socials: {
        email: 'aryachatterjee8715@gmail.com'
      }
    },
    {
      id: 37,
      name: 'Devansh Gupta',
      role: 'Team Leader',
      tag: 'leader',
      image: '/portraits/f7052d3f5b2abc65.webp',
      socials: {
        email: 'devanshgupta0505006@gmail.com',
        linkedin: 'https://www.linkedin.com/in/devansh-gupta-43b57830a/',
        github: 'https://github.com/devanshgupta0505006-svg'
      }
    },
    {
      id: 38,
      name: 'Sudarsan D Naidu',
      role: 'Recovery Head',
      tag: 'aero',
      image: '/portraits/4e397a78db505e5d.webp',
      socials: {
        email: 'sdnaidu2007@gmail.com',
        linkedin: 'https://www.linkedin.com/in/sudarsan-d-naidu-897438383',
        github: 'https://github.com/scientific-dev'
      }
    },
    {
      id: 39,
      name: 'Palak Chhaparwal',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/15609ae38ec63933.webp',
      socials: {
        email: 'palakchhaparwal11@gmail.com',
        linkedin: 'https://www.linkedin.com/in/palak-chhaparwal-285953374',
        github: 'https://github.com/Palakc11'
      }
    },
    {
      id: 40,
      name: 'Akshat Richhariya',
      role: 'Head of Payload',
      tag: 'payload',
      image: '/portraits/7d46c8babe640e79.webp',
      socials: {
        email: 'akshat.richh174@gmail.com',
        linkedin: 'https://in.linkedin.com/in/akshat-richhariya-0b9883322',
        github: 'https://github.com/oneSevenAR'
      }
    },
    {
      id: 41,
      name: 'Ansh Sinha',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/6f4643670e45fc9d.webp',
      socials: {
        email: 'anshsinha468@gmail.com',
        linkedin: 'https://www.linkedin.com/in/ansh-sinha-20778b34b/',
        github: 'https://github.com/ansh468'
      }
    },
    {
      id: 42,
      name: 'Mahathi Subramanian',
      role: 'Head of Management',
      tag: 'management',
      image: '/portraits/9aedc07a911221f8.webp',
      socials: {
        email: 'maha38thi@gmail.com',
        linkedin: 'https://www.linkedin.com/in/mahathi-subramanian-876779345/'
      }
    },
    {
      id: 43,
      name: 'Shaunak Prashant Saraf',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/27da27bf79e18710.webp',
      socials: {
        email: 'saraf.shaunak123@gmail.com'
      }
    },
    {
      id: 44,
      name: 'Krishna Gund',
      role: 'Senior Member',
      tag: 'avionics',
      image: '/portraits/54a004d723c68517.webp',
      socials: {
        email: 'krishgund54@gmail.com',
        linkedin: 'https://www.linkedin.com/in/krishna-gund-46b477310/',
        github: 'https://github.com/KezP3z'
      }
    },
    {
      id: 45,
      name: 'Meghha Rajith',
      role: 'Head of Aerodynamics',
      tag: 'aero',
      image: '/portraits/0d7406e0837c6d28.webp',
      socials: {
        email: 'meghha21@gmail.com',
        linkedin: 'https://www.linkedin.com/in/meghha-rajith-66500a34a/'
      }
    },
    {
      id: 46,
      name: 'Kartik Yadav',
      role: 'Head of Propulsion and Research',
      tag: 'propulsion',
      image: '/portraits/d9215feb96c3716a.webp',
      socials: {
        email: 'eeexxddeee@gmail.com',
        linkedin: 'https://www.linkedin.com/in/kartik-yadav-840a87324/'
      }
    },
    {
      id: 47,
      name: 'Bhumik Chhabra',
      role: 'Head of Structures',
      tag: 'structures',
      image: '/portraits/c80fa1af9f4019dc.webp',
      socials: {
        email: 'chhabrabhumik0@gmail.com',
        linkedin: 'https://www.linkedin.com/in/bhumikchhabra',
        github: 'https://github.com/bhumik5686'
      }
    },
    {
      id: 48,
      name: 'Shalik Raj',
      role: 'Senior Member',
      tag: 'propulsion',
      image: '/portraits/3692cf47b91fe1c8.webp',
      socials: {
        email: 'rajshalik@gmail.com',
        linkedin: 'https://www.linkedin.com/in/shalik-raj-a0495b1a0/'
      }
    },
    {
      id: 49,
      name: 'Adithya Krishna Suji',
      role: 'Senior Member',
      tag: 'payload',
      image: '/portraits/f896a53e439f9cd7.webp',
      socials: {
        email: 'A6ithyasuji@gmail.com',
        linkedin: 'https://www.linkedin.com/in/adithya-krishna-suji-089597319?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
      }

    },
  {
    id: 50,
    name: 'Aadi Sasane',
    role: 'Junior Member',
    tag: 'propulsion',
    image: '',
    socials: {}
  },
  {
    id: 51,
    name: 'Abhinav Prashant',
    role: 'Junior Member',
    tag: 'propulsion',
    image: '',
    socials: {}
  },
  {
    id: 52,
    name: 'Abhinav Vattimilli',
    role: 'Junior Member',
    tag: 'structures',
    image: '',
    socials: {}
  },
  {
    id: 53,
    name: 'Adarsh Subhash',
    role: 'Junior Member',
    tag: 'management',
    image: '',
    socials: {}
  },
  {
    id: 54,
    name: 'Advik Choudhary',
    role: 'Junior Member',
    tag: 'structures',
    image: '',
    socials: {}
  },
  {
    id: 55,
    name: 'Arnav Batra',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 56,
    name: 'Aryan Singh',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 57,
    name: 'Aryan Mal',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 58,
    name: 'Bevan Joshua Dsouza',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 59,
    name: 'Dhruva Tejas Shah',
    role: 'Junior Member',
    tag: 'aero',
    image: '',
    socials: {}
  },
  {
    id: 60,
    name: 'Jitarth P Ambasana',
    role: 'Junior Member',
    tag: 'propulsion',
    image: '',
    socials: {}
  },
  {
    id: 61,
    name: 'Kaustubh Chaturvedi',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 62,
    name: 'Maahir Verma',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 63,
    name: 'Narun Joe',
    role: 'Junior Member',
    tag: 'aero',
    image: '',
    socials: {}
  },
  {
    id: 64,
    name: 'Pranav Anidil Padinhattayil',
    role: 'Junior Member',
    tag: 'structures',
    image: '',
    socials: {}
  },
  {
    id: 65,
    name: 'Shaunak Shrikhande',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 66,
    name: 'Sidhaant Shankar',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 67,
    name: 'Sounak Bhattacherjee',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 68,
    name: 'Sujay Uday Deshmane',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 69,
    name: 'Tejas Rajesh Matta',
    role: 'Junior Member',
    tag: 'propulsion',
    image: '',
    socials: {}
  },
  {
    id: 70,
    name: 'Yashish Seth',
    role: 'Junior Member',
    tag: 'management',
    image: '',
    socials: {}
  },
  {
    id: 71,
    name: 'Ameesha Goel',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 72,
    name: 'Antara Bhattacharjee',
    role: 'Junior Member',
    tag: 'aero',
    image: '',
    socials: {}
  },
  {
    id: 73,
    name: 'Avni Dang',
    role: 'Junior Member',
    tag: 'payload',
    image: '',
    socials: {}
  },
  {
    id: 74,
    name: 'Devanshi Khatuja',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 75,
    name: 'Dishita Ahuja',
    role: 'Junior Member',
    tag: 'avionics',
    image: '',
    socials: {}
  },
  {
    id: 76,
    name: 'Samidha Arora',
    role: 'Junior Member',
    tag: 'management',
    image: '',
    socials: {}
  }
  ];

export const teamSections = [
  { title: 'Leadership', tag: 'leader' },
  { title: 'Aerodynamics', tag: 'aero' },
  { title: 'Avionics', tag: 'avionics' },
  { title: 'Payload', tag: 'payload' },
  { title: 'Propulsion', tag: 'propulsion' },
  { title: 'Structures', tag: 'structures' },
  { title: 'Management', tag: 'management' },
  { title: 'Faculty Advisors', tag: 'advisor' }
];

export const currentTeamMembers = teamMembers.filter(({ id }) => id >= 23);

export const alumniBySeason = {
    '2026': {
      tagline: 'thrustMIT team members and subsystem leads, 2025–26',
      members: teamMembers
        .filter(member => member.id <= 22)
        .map(member => ({
          id: member.id,
          name: member.name,
          image: member.image,
          atThrustMIT: member.role === 'Senior Member'
            ? `${{
                aero: 'Aerodynamics',
                avionics: 'Avionics',
                payload: 'Payload',
                propulsion: 'Propulsion',
                structures: 'Structures',
                management: 'Management'
              }[member.tag]} Member`
            : member.role,
          currentWork: '',
          socials: member.socials
        }))
    },
    '2025': {
      members: [
        {
          id: 1,
          name: 'Satvik Agrawal',
          image: '/portraits/90f0a28ad5be9af2.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/satvik-agrawal86/',
            email: 'satvikagrawal.86@gmail.com'
          }
        },
        {
          id: 2,
          name: 'Geethika Ravu',
          image: '/portraits/f1edc60500ad65fa.webp',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/geethika-sree-ravu-0a4553259/',
            email:'geethikaravu@gmail.com'
          }
        },
        {
          id: 3,
          name: 'Ajinkya Sathe',
          image: '/portraits/01391369a7eda503.webp',
          atThrustMIT: 'Aerodynamics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ajinkya-sathe-234a1028a/',
            email: 'superajinkya783@gmail.com'
          }
        },
        {
          id: 13,
          name: 'Ayyan Bhartia',
          image: '/portraits/0970ffad70cc8d54.webp',
          atThrustMIT: 'Aerodynamics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ayyan-bhartia-1a8700241/',
            email: 'ayyanbhartia@gmail.com'
          }
        },
        {
          id: 14,
          name: 'Samarth Vinod',
          image: '/portraits/a7fea34d504f6e99.webp',
          atThrustMIT: 'Avionics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/samarth-vinod-9309a324a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
            email: 'samglobal24@gmail.com'
          }
        },
        {
          id: 20,
          name: 'Adithi Shetty N',
          image: '/portraits/c2f12281a2452312.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/adithi-shetty-n/',
            github: 'https://github.com/adithishetty01',
            email: 'adithishetty752@gmail.com'
          }
        },
        {
          id: 21,
          name: 'Jahnavi U',
          image: '/portraits/53580d875a5cd8f8.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/jahnavi-uppaluri-011a4026a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
            github: 'https://github.com/cygnus06',
            email: 'uppalurijahnavi@gmail.com'
          }
        },
        {
          id: 22,
          name: 'Tejas Patil',
          image: '/portraits/ef27b82477aaa0ac.webp',
          atThrustMIT: 'Payload Co-Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/tejas-patil-0b8946246/',
            github: 'tejas2510 (Tejas Patil) · GitHub',
            email: 'tejaspvt231@gmail.com'
          }
        },
        {
          id: 23,
          name: 'Mohul Podder',
          image: '/portraits/2f8c564fe71dea9f.webp',
          atThrustMIT: 'Payload Co-Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/mohul-podder-699940265/',
            github: 'https://github.com/M4podder',
            email: 'mpodder711@gmail.com'
          }
        },
        {
          id: 12,
          name: 'Aryan Gupta',
          image: '/portraits/25fc678d4c2f0553.webp',
          atThrustMIT: 'Payload Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aryan-gupta-55404826a/?originalSubdomain=in',
            email: 'planetaryan2004@gmail.com'
          }
        },
        {
          id: 18,
          name: 'Madhav Sonkusare',
          image: '/portraits/e80cda7e3a34a2aa.webp',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/madhav-sonkusare-550578250/',
            email: 'madhav.sonkusare@gmail.com'
          }
        },
        { id: 19,
          name: 'Shreemad Burade',
          image: '/portraits/e3a3e146da84a8b3.webp',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/shreemad-burade-97b73224a/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
            email: 'shreemadb@gmail.com'
          }
        },
        {
          id: 24,
          name: 'Akash Siddharth',
          image: '/portraits/b5da2c938bf38c96.webp',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            email: 'akasiddarth7107@gmail.com'
          }
        }

      ]
    },
    '2024': {
      members: [
        {
          id: 4,
          name: 'Parth Jain',
          image: '/portraits/261ddb69eb9b9509.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/jain-parth/',
            email: 'parthjain03@gmail.com'
          }
        },
        {
          id: 5,
          name: 'Vinoy S',
          image: '/portraits/c6dcb97fe4461a63.webp',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            email: 'mailmevinoy@gmail.com'
          }
        },
        {
          id: 15,
          name: 'Vedang Bhosale',
          image: '/portraits/ee0b2e6a174a9443.webp',
          atThrustMIT: 'Aerodynamics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vedang-bhosale-bb340b24a',
            github: 'https://github.com/Vedang2002',
            email: 'vedangbhosale2002@gmail.com'
          }
        },
        {
          id: 16,
          name: 'Aiyaz Karani',
          image: '/portraits/f09cead95730830d.webp',
          atThrustMIT: 'Recovery Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aiyaz-karani-09483821a/?originalSubdomain=in',
            email: 'aiyazkarani@gmail.com'
          }
        },
        {
          id: 17,
          name: 'Monish Anne',
          image: '/portraits/c8a347a229b3e5e1.webp',
          atThrustMIT: 'Avionics Head',
          currentWork: '',
          socials: {
            email: 'monhar1407@gmail.com'
          }
        },
        {
          id: 24,
          name: 'Satwik Agarwal',
          image: '/portraits/bef213c15b9b6189.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/satwik-agarwal-a7b14323a',
            email: 'asatwik218@gmail.com'
          }
        },
        {
          id: 25,
          name: 'Keeratraj Singh',
          image: '/portraits/afc6ed56fbe2b937.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/keeratraj-singh-00660a219',
            email: 'rajsinghsach@gmail.com'
          }
        },
        {
          id: 26,
          name: 'Aman Soni',
          image: '/portraits/708dbf3890463524.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aman-soni-214262255',
            github: 'https://github.com/itzzamann',
            email: 'amansoni16@icloud.com'
          }
        },
        {
          id: 27,
          name: 'Hrishikesh Singh Yadav',
          image: '/portraits/29a283696a35e24f.webp',
          atThrustMIT: 'Payload Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/hrishikesh-singh-yadav-0aaa28244',
            github: 'https://github.com/HrishikeshSinghYdadav',
            email: 'yadavhrishikeshsingh@gmail.com'
          }
        },
        {
          id: 28,
          name: 'Joshvir Nirula',
          image: '/portraits/de3fd95591a848ba.webp',
          atThrustMIT: 'Payload Member',
          currentWork: '',
          socials: {
            github: 'https://github.com/JoshvirNarula',
            email: ''
          }
        },
        {
          id: 29,
          name: 'Vedansh Mittal',
          image: '/portraits/46bf3871b4372b92.webp',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vedansh-mittal-16b169211',
            email: 'mittalvedansh7@gmail.com'
          }
        },
        {
          id: 30,
          name: 'Kripal',
          image: '/portraits/74e39ccb28fb7243.webp',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/kripal-rao-3a718a225',
            email: 'Kripalrao12@gmail.com'
          }
        },
        {
          id: 31,
          name: 'Dhruva Karanth',
          image: '/portraits/a5075edeb4d4e65b.webp',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            email: 'dhruvakaranth@gmail.com'
          }
        },
        {
          id: 32,
          name: 'Bharat Dutta',
          image: '/portraits/ed3ac63a580c43c1.webp',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/bharatdutta',
            email: 'bharattdutta@gmail.com'
          }
        },
        {
          id: 33,
          name: 'Mahesh Chalamala',
          image: '/portraits/b3967f3778a341ad.webp',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/mahesh-chalamala-474835231',
            github: 'https://github.com/mahesh1112k04',
            email: 'chmahesh618@gmail.com'
          }
        },
        {
          id: 34,
          name: 'Devika Subash',
          image: '/portraits/981674876acf2396.webp',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            email: 'devikasubash30@gmail.com'
          }
        }
      ]
    },
    '2023': {
      members: [
        {
          id: 6,
          name: 'Ashwinraj M. Renuka',
          image: '/portraits/424a9af4c090e01b.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ashwinraj-manikandan-8095821b0',
            email: 'ashvinraj555@gmail.com'
          }
        },
        {
          id: 7,
          name: 'Emad Shattari',
          image: '/portraits/e2d1ac81650cec6b.webp',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/mwlite/in/emad-shattari-aa366b236',
            github: 'https://github.com/thefranticbeing',
            email: 'imadbinams@gmail.com'
          }
        },
        {
          id: 35,
          name: "Ronan Mark D’souza",
          image: '',
          atThrustMIT: 'Avionics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ronan-mark-d%E2%80%99souza-719851206',
            github: 'https://github.com/ronanmarkdsouza',
            email: 'onanmarkdsouza@gmail.com'
          }
        },
        {
          id: 36,
          name: 'Darpan Theng',
          image: '',
          atThrustMIT: 'Controls Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/darpan-theng/',
            email: 'theng.darpan@gmail.com'
          }
        },
        {
          id: 37,
          name: 'Utkarsh Anand',
          image: '/portraits/a78b32aa19b2a1b8.webp',
          atThrustMIT: 'Payload Head',
          currentWork: '',
          socials: {
            github: 'https://github.com/utkarshanand140',
            email: 'utkarshanand221@gmail.com'
          }
        },
        {
          id: 38,
          name: 'Tanvi Agrawal',
          image: '',
          atThrustMIT: 'Research Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/tanvi-a-349472217/',
            email: 'tanviagrawal02@gmail.com'
          }
        },
        {
          id: 39,
          name: 'Sharada Belagavi',
          image: '',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            email: 'sharadaspace18@gmail.com'
          }
        },
        {
          id: 40,
          name: 'Aastha Bhatnagar',
          image: '',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aastha-bhatnagar-332692218/',
            email: 'aastha.2505ab@gmail.com'
          }
        },
        {
          id: 41,
          name: 'Arjun Chhabra',
          image: '',
          atThrustMIT: 'Management Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/arjun-chhabra-8b9772224',
            email: 'arjunchhabra2015@gmail.com'
          }
        },
        {
          id: 42,
          name: 'Kadar Basha Azad ',
          image: '',
          atThrustMIT: 'Aerodynamics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/kadar-basha-azad-13advf',
            github: 'https://github.com/Zero-7860',
            email: 'kadarbasha.azad@gmail.com'
          }
        },
        {
          id: 43,
          name: 'Anway Das',
          image: '',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/anway-das-ab18b7254/'
          }
        },
        {
          id: 44,
          name: 'Thakur Pranav',
          image: '',
          atThrustMIT: 'Payload Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/thakur4pranav',
            github: 'https://github.com/PranavThakur4',
            email: 'hellopranavthakur@gmail.com'
          }
        },
        {
          id: 45,
          name: 'Diya Parekh',
          image: '',
          atThrustMIT: 'Payload Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/diya-parekh-5130321b6',
            email: 'diyaaparekh@gmail.com'
          }
        },
        {
          id: 46,
          name: 'Vanshitha',
          image: '',
          atThrustMIT: 'Payload Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vanshitha-r-b4b3a7205',
            github: 'https://github.com/Vanshitha',
            email: 'vanshitha02@gmail.com'
          }
        },
        {
          id: 47,
          name: 'Raeid Basit Mukadam',
          image: '',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            email: 'raeidmukadam123@gmail.com'
          }
        },
        {
          id: 48,
          name: 'Jayadeep',
          image: '',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/jayadeep-gangarapu-606a31211',
            email: 'gangarapu.jayadeep@gmail.com'
          }
        },
        {
          id: 49,
          name: 'Aryaman Gadiya',
          image: '',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            email: 'gadiyaaryaman122@gmail.com'
          }
        }
      ]
    },
    '2022': {
      members: [
        {
          id: 8,
          name: 'Aneesh Salian',
          image: '',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aneesh-salian-39238b1b5',
            email: 'aneeshsalian8@gmail.com'
          }
        },
        {
          id: 50,
          name: 'Samanway Chakraborty',
          image: '',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/mwlite/in/samanway-chakraborty-04a831193',
            email: 'samanway5301@gmail.com'
          }
        },
        {
          id: 51,
          name: 'Aryaman Srivastav',
          image: '',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/blackk100/',
            twitter: '',
            email: 'aryaman.srivastav@learner.manipal.edu'
          }
        },
        {
          id: 52,
          name: 'Siddharth Sudhakar',
          image: '',
          atThrustMIT: 'Avionics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/siddharth-s-1206/',
            email: 's.siddharth.2207@gmail.com'
          }
        },
        {
          id: 53,
          name: 'Anshul Agrawal',
          image: '',
          atThrustMIT: 'Payload and Research Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/anshul-agrawal-5761301b3',
            email: 'anshul.agrawal.1908@gmail.com'
          }
        },
        {
          id: 54,
          name: 'Prishita Rathore',
          image: '/portraits/711ae8307b83455a.webp',
          atThrustMIT: 'Payload and Research Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/prishita-rathore-6ba3851b5',
            email: 'prishita_r@yahoo.com'
          }
        },
        {
          id: 55,
          name: 'Prajwal Jayaraman',
          image: '',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/prajwal-jayaraman-a7658a195',
            email: 'prajwal.jay9.75@gmail.com'
          }
        },
        {
          id: 56,
          name: 'Vignesh Renganathan',
          image: '',
          atThrustMIT: 'Controls Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vignesh-renganathan-8bb2101b5',
            email: 'renganvignesh2@gmail.com'
          }
        },
        {
          id: 57,
          name: 'Prakhar Swarnakar',
          image: '',
          atThrustMIT: 'Management Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/prakhar-swarnakar-5771a5199/'
          }
        },
        {          
          id: 58,
          name: 'Abhyudaya Singh',
          image: '',
          atThrustMIT: 'Aerodynamics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/abhyudaya-singh-58a38b1b5',
            email: 'abhyudayasingh08@gmail.com'
          }
        },
        {
          id: 59,
          name: 'Advait Bongu',
          image: '',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/advait-bongu',
            email: 'advait.bongu@gmail.com'
          }
        },
        {
          id: 60,
          name: 'Aditya Vamsi Kumbhari',
          image: '',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            email: 'adityavamsik@gmail.com'
          }
        },
        {
          id: 61,
          name: 'Nathan Karl Tauro',
          image: '/portraits/ecc4bd87a6b47675.webp',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/nathantauro',
            email: 'cr7ntg@gmail.com'
          }
        },
        {
          id: 62,
          name: 'Khushal Amrish Agarwal',
          image: '',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'https://linkedin.com/in/khushal-agarwal-30875a1a2',
            email: 'agarwalkhushal2001@gmail.com'
          }
        },
        {
          id: 63,
          name: 'Jeslyn Mary Bijju',
          image: '',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/jeslyn-bijju-173734216/',
            email: 'jeslynbijju77@gmail.com'
          }
        }
      ]
    },
    '2021': {
      members: [
        {
          id: 9,
          name: 'Sai Sankalp S',
          image: '/portraits/b44ac24518861481.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/sai-sankalp-shekar-897820169',
            email: 'sai.sankalp26@gmail.com'
          }
        },
        {
          id: 64,
          name: 'Vandan Chinnappa',
          image: '/portraits/4ec5415e88b514f1.webp',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vandanchinnappa',
            email: 'vandanchinnappams@gmail.com'
          }
        },
        {
          id: 65,
          name: 'Avinav Pandey',
          image: '/portraits/40d572e09c658658.webp',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/avinavpandey0604',
            email: 'pavinav@gmail.com'
          }
        },
        {
          id: 66,
          name: 'Yuvraj Jain',
          image: '/portraits/d4edd048418ab22d.webp',
          atThrustMIT: 'Payload and Research Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/mwlite/in/yuvraj-jain-1a8a591b7',
            github: 'https://github.com/nutcasev15',
            email: 'yuvraj.jtlr@outlook.in'
          }
        },
        {
          id: 67,
          name: 'Priyank Agarwal',
          image: '/portraits/df9846df7c4752a6.webp',
          atThrustMIT: 'Payload and Research Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/priyankagarwal1',
            email: 'priyank.agarwal2001@gmail.com'
          }
        },
        {
          id: 68,
          name: 'Nirvik Choudhury',
          image: '/portraits/b7e53538a399cbab.webp',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/nirvikchoudhury',
            email: 'nirvik99choudhury@gmail.com'
          }
        },
        {
          id: 69,
          name: 'Vansh Ratna Sharma',
          image: '',
          atThrustMIT: 'Aerodynamics Member',
          currentWork: '',
          socials: {
            email: 'vanshsharma1028@gmail.com'
          }
        },
        {
          id: 70,
          name: 'Aashna Seth',
          image: '/portraits/2aed870c2fe0f4f9.webp',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'http://linkedin.com/in/aashna-seth-312367186',
            email: 'aashnaseth259@gmail.com'
          }
        },
        {
          id: 71,
          name: 'Ritisha Verma',
          image: '/portraits/f8a625eaae9e741a.webp',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            email: 'ritisha.r.verma@gmail.com'
          }
        }
      ]
    },
    '2020': {
      members: [
        {
          id: 10,
          name: 'Ambarish Ghan',
          image: '/portraits/9652fa5deec3e4b5.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ambarish-ghan',
            email: 'ambarishghan@yahoo.com'
          }
        },
        {
          id: 73,
          name: 'Vinit S. Shettigar',
          image: '/portraits/acda4b5a200116a4.webp',
          atThrustMIT: 'Structures Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vinit-shettigar-256073183',
            email: 'shettigarvinit23299@gmail.com'
          }
        },
        {
          id: 74,
          name: 'Vedant Ladsaria',
          image: '/portraits/fb6c7126d8af6b2a.webp',
          atThrustMIT: 'Treasurer',
          currentWork: '',
          socials: {
            email: 'vedant.ladsaria@learner.manipal.edu'
          }
        },
        {
          id: 75,
          name: 'Tilak Kumar',
          image: '/portraits/2cf48c716d430178.webp',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            email: 'Tk4121997@gmail.com'
          }
        },
        {
          id: 76,
          name: 'Shekhar Pathak',
          image: '/portraits/96337b1b014d9e24.webp',
          atThrustMIT: 'Avionics Head',
          currentWork: '',
          socials: {
            email: 'shekharpathak125@gmail.com'
          }
        },
        {
          id: 77,
          name: 'Rishi Chauhan',
          image: '/portraits/3e166ec49ef597fe.webp',
          atThrustMIT: 'Aerodynamics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/mwlite/in/rishi-anil-chauhan',
            email: 'rishiforwork@outlook.com'
          }
        },
        {
          id: 78,
          name: 'Viswanath RS',
          image: '/portraits/330cbbcbf0b6b2ff.webp',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/viswanath-rs/',
            email: 'viswanathsomu6@gmail.com'
          }
        },
        {
          id: 79,
          name: 'Sameer Agarwal',
          image: '/portraits/6ffa186cf59d6344.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/sameer-agarwal-O33O',
            github: 'https://github.com/sameer0330',
            email: 'agarwalsameer99@gmail.com'
          }
        },
        {
          id: 80,
          name: 'Sohith Kakumanu',
          image: '/portraits/f70c5484756abbc1.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/sohith-kakumanu'
          }
        }
      ]
    },
    '2019': {
      members: [
        {
          id: 11,
          name: 'Ashish Samanta',
          image: '/portraits/d5408cb221ac1515.webp',
          atThrustMIT: 'Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ashish-samanta-spjimr',
            github: 'https://github.com/samash1729',
            email: 'sam.ash1729@gmail.com'
          }
        },
        {
          id: 81,
          name: 'Kanishk Gupta',
          image: '/portraits/d55dd8e95de0e06f.webp',
          atThrustMIT: 'Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/kanishkgupta1/',
            email: 'kanishkg99@gmail.com'
          }
        },
        {
          id: 82,
          name: 'Mithil Bhuta',
          image: '',
          atThrustMIT: 'Propulsion Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/realmithilbhuta/',
            email: 'mithilbhuta3@gmail.com'
          }
        },
        {
          id: 83,
          name: 'Utkarsh Mehra',
          image: '/portraits/0552a971ca5ebb58.webp',
          atThrustMIT: 'Aerodynamics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/utkarsh-mehra-spjimr',
            email: 'singhutk1998@gmail.com'
          }
        },
        {
          id: 84,
          name: 'Aurindom Mahanti',
          image: '/portraits/3192a198fe348cf0.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/aurindom-mahanti-5b47b8135/',
            email: 'aurindommahanti@gmail.com'
          }
        },
        {
          id: 85,
          name: 'Saransh Goel',
          image: '/portraits/9b0f15c4afa6aa0a.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/saransh-goel-179304158',
            email: 'saransh.jvv@gmail.com'
          }
        },
        {
          id: 86,
          name: 'Pavan',
          image: '/portraits/e6d3b3df71b7ee3d.webp',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            email: 'nimmagadda.pavan1998@gmail.com'
          }
        },
        {
          id: 87,
          name: 'Abhishek Murali Kalluri',
          image: '/portraits/12aed5bd55b11e57.webp',
          atThrustMIT: 'Propulsion Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/abhishek-kalluri',
            email: 'abhishekkalluri@gmail.com'
          }
        },
        {
          id: 88,
          name: 'Ayushi Jha',
          image: '/portraits/7e83441b5d8917f9.webp',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ayushijha31',
            email: 'ayushi.jha31@gmail.com'
          }
        },
        {
          id: 89,
          name: 'Shubham Droliya',
          image: '/portraits/d3ab6c546a117f5c.webp',
          atThrustMIT: 'Treasurer',
          currentWork: '',
          socials: {
            email: 'shubhamdroliya1997@gmail.com'
          }
        },
        {
          id: 90,
          name: 'Praveen Kumar Chaubey',
          image: '/portraits/76176b910a30b33f.webp',
          atThrustMIT: 'Avionics Member',
          currentWork: '',
          socials: {
            email: 'chaubey0praveen@gmail.com'
          }
        },
        {
          id: 91,
          name: 'Ashish Paka',
          image: '',
          atThrustMIT: 'Structures and composites',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/ashish-paka-621034b5/',
            email: 'ashishpaka1998@gmail.com'
          }
        }
      ]
    },
    '2018': {
      members: [
        {
          id: 12,
          name: 'Amogh Govil',
          image: '/portraits/ee1d48cee4de458a.webp',
          atThrustMIT: 'Co-Founder, Team Leader',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/govilamogh',
            email: 'govilamogh@gmail.com'
          }
        },
        {
          id: 92,
          name: 'Surya Nittur',
          image: '/portraits/c10efe5df7f6e92d.webp',
          atThrustMIT: 'Co-Founder, Team Manager',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/suryanittur/',
            email: 'nittur.surya@gmail.com'
          }
        },
        {
          id: 93,
          name: 'Lokesh Kumar',
          image: '/portraits/a73e2b5947953903.webp',
          atThrustMIT: 'Co-Founder, Mechanical Head',
          currentWork: '',
          socials: {
            linkedin: 'http://linkedin.com/in/lokesh9393',
            email: 'lokeshsolanki9393@gmail.com'
          }
        },
        {          
          id: 94,
          name: 'Vedang Kokil',
          image: '/portraits/dd618ffa3215e246.webp',
          atThrustMIT: 'Co-Founder, Avionics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vedang-kokil',
            email: 'vedangkokil22@gmail.com'
          }
        },
        {
          id: 95,
          name: 'M Vishnu Teja Chowdary',
          image: '/portraits/c7048d3ea15a5f5d.webp',
          atThrustMIT: 'Aerodynamics Head',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/vishnu-teja-maddipatla-557552160',
            email: 'vishnutejamaddipatla@gmail.com'
          }
        },
        {
          id: 96,
          name: 'Nakul Gupta',
          image: '/portraits/d64f055ba07a9a02.webp',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/gnakul',
            email: 'nakulg1998@gmail.com'
          }
        },
        {
          id: 97,
          name: 'Saurabh Vijay Bagare',
          image: '/portraits/dbc31de4eef59338.webp',
          atThrustMIT: 'Aerodynamics Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/saurabh-bagare/'
          }
        },
        {
          id: 98,
          name: 'Prashul Kumar',
          image: '/portraits/9b5ce79d3acb77c0.webp',
          atThrustMIT: 'Structures Member',
          currentWork: '',
          socials: {
            linkedin: 'http://www.linkedin.com/in/prashul-kumar',
            email: 'kumarprashul@yahoo.co.in'
          }
        },
        {
          id: 99,
          name: 'Shubhankar Murar',
          image: '/portraits/304798b66504a310.webp',
          atThrustMIT: 'Management Member',
          currentWork: '',
          socials: {
            linkedin: 'https://www.linkedin.com/in/shubhankar-murar/',
            email: 'murar.shubhankar@gmail.com'
          }
        }
      ]
    }
  };

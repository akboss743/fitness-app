export const sports = [
  { id: 'cricket', name: 'Cricket', icon: '🏏', nameHindi: 'क्रिकेट' },
  { id: 'football', name: 'Football', icon: '⚽', nameHindi: 'फुटबॉल' },
  { id: 'badminton', name: 'Badminton', icon: '🏸', nameHindi: 'बैडमिंटन' },
  { id: 'running', name: 'Running', icon: '🏃', nameHindi: 'दौड़ना' },
  { id: 'basketball', name: 'Basketball', icon: '🏀', nameHindi: 'बास्केटबॉल' },
  { id: 'tennis', name: 'Tennis', icon: '🎾', nameHindi: 'टेनिस' },
];

export const exerciseImages = {
  neck_rolls: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  arm_circles: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  torso_twists: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  leg_swings: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=800&h=600&fit=crop',
  high_knees: 'https://images.unsplash.com/photo-1486218119243-1388350ad8e6?w=800&h=600&fit=crop',
  shoulder_stretch: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&h=600&fit=crop',
  quad_stretch: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&h=600&fit=crop',
  lower_back_rotation: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  calf_roll: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop',
  deep_breathing: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  jogging: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
  lateral_shuffles: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=800&h=600&fit=crop',
  hip_circles: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  ankle_rotations: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=800&h=600&fit=crop',
  butt_kicks: 'https://images.unsplash.com/photo-1486218119243-1388350ad8e6?w=800&h=600&fit=crop',
  wrist_rotations: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  shadow_badminton: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=600&fit=crop',
  split_squats: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop',
  shoulder_rotations: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&h=600&fit=crop',
  jump_rope: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&h=600&fit=crop',
  walk_to_jog: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
  walking_lunges: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=800&h=600&fit=crop',
  calf_raises: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop',
  side_steps: 'https://images.unsplash.com/photo-1486218119243-1388350ad8e6?w=800&h=600&fit=crop',
  forward_fold: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  figure_four: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&h=600&fit=crop',
  hip_flexor: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  jumping_jacks: 'https://images.unsplash.com/photo-1486218119243-1388350ad8e6?w=800&h=600&fit=crop',
  defensive_slides: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop',
  torso_twist_basketball: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  ankle_hops: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop',
  racket_swings: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=600&fit=crop',
  sprint_starts: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
  default: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
};

export const exercises = {
  cricket: {
    warmup: [
      {
        id: 'cricket_warmup_1',
        title: 'गर्दन घुमाव (Neck Rolls)',
        titleHindi: 'गर्दन को धीरे-धीरे गोल-गोल घुमाएं',
        duration: '30 सेकंड',
        difficulty: 'beginner',
        image: 'neck_rolls',
        steps: [
          'सीधे खड़े हों, पैर कंधे की चौड़ाई पर',
          'धीरे-धीरे подбородок को छाती की तरफ झुकाएं',
          'सिर को दाईं कंधे की तरफ घुमाएं',
          'पीछे और बाईं तरफ घुमाएं',
          '5 चक्कर पूरे करें, फिर उल्टी दिशा में'
        ],
        tips: ['धीरे और नियंत्रित गतिविधि रखें', 'गहरी सांस लेते रहें']
      },
      {
        id: 'cricket_warmup_2',
        title: 'बांह चक्कर (Arm Circles)',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'arm_circles',
        steps: [
          'दोनों बाहों को बगल में फैलाएं',
          'छोटे चक्कर से शुरू करें',
          'धीरे-धीरे चक्कर का आकार बढ़ाएं',
          '20 सेकंड बाद दिशा बदलें',
          'कोर को engaged रखें'
        ],
        tips: ['बॉलिंग और फील्डिंग की तैयारी के लिए बढ़िया', 'नियमित सांस बनाए रखें']
      },
      {
        id: 'cricket_warmup_3',
        title: 'धड़ मोड़ (Torso Twists)',
        duration: '40 सेकंड',
        difficulty: 'beginner',
        image: 'torso_twists',
        steps: [
          'पैर कंधे से ज्यादा चौड़ा करें',
          'हाथ कमर पर रखें',
          'धड़ को पूरी तरह दाईं ओर मोड़ें',
          'केंद्र में वापस आएं',
          'बाईं ओर पूरी तरह मोड़ें',
          'हर तरफ 10 बार दोहराएं'
        ],
        tips: ['बल्लेबाजी के रोटेशन के लिए जरूरी', 'कूल्हे स्थिर रखें']
      },
      {
        id: 'cricket_warmup_4',
        title: 'पैर झूल (Leg Swings)',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'leg_swings',
        steps: [
          'दीवार के पास खड़े हों संतुलन के लिए',
          'दाएं पैर को आगे-पीछे झुलाएं',
          'पैर सीधा रखें',
          '15 झूल करें',
          'बाएं पैर पर स्विच करें',
          'बाएं पैर से भी 15 झूल करें'
        ],
        tips: ['हिप फ्लेक्सर्स को ढीला करता है', 'विकेट के बीच दौड़ने के लिए जरूरी']
      },
      {
        id: 'cricket_warmup_5',
        title: 'हाई नीज (High Knees)',
        duration: '45 सेकंड',
        difficulty: 'intermediate',
        image: 'high_knees',
        steps: [
          'सीधे खड़े हों, पैर कूल्हे की चौड़ाई पर',
          'दाहिना घुटना कूल्हे की ऊंचाई तक उठाएं',
          'जल्दी से बाएं घुटने पर स्विच करें',
          'दौड़ने की गति से हाथ पंप करें',
          '45 सेकंड तक जारी रखें'
        ],
        tips: ['हृदय गति बढ़ाता है', 'स्प्रिंटिंग के लिए पैर तैयार करता है']
      }
    ],
    recovery: [
      {
        id: 'cricket_recovery_1',
        title: 'कंधा खिंचाव (Shoulder Stretch)',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'shoulder_stretch',
        steps: [
          'दाहिना हाथ छाती के आर-पार लाएं',
          'बाएं हाथ से हाथ को और करीब दबाएं',
          '20 सेकंड रुकें',
          'हाथ बदलें और दोहराएं',
          'कंधे और ऊपरी पीठ में खिंचाव महसूस करें'
        ],
        tips: ['बॉलिंग या फील्डिंग के बाद', 'खिंचाव के दौरान धक्का न दें']
      },
      {
        id: 'cricket_recovery_2',
        title: 'क्वाड स्ट्रेच (Quad Stretch)',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'quad_stretch',
        steps: [
          'बाएं पैर पर खड़े हों',
          'दाहिना घुटना मोड़ें और टखना पकड़ें',
          'एड़ी को ग्लूट्स की तरफ खींचें',
          'घुटने एक-दूसरे के करीब रखें',
          'हर तरफ 20 सेकंड रुकें'
        ],
        tips: ['बल्लेबाजी के बाद जरूरी', 'संतुलन के लिए दीवार का उपयोग करें']
      },
      {
        id: 'cricket_recovery_3',
        title: 'पीठ घुमाव (Lower Back Rotation)',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'lower_back_rotation',
        steps: [
          'घुटने मोड़कर पीठ के बल लेटें',
          'पैर जमीन पर सपाट रखें',
          'धीरे से दोनों घुटनों को दाईं ओर गिराएं',
          '15 सेकंड रुकें',
          'केंद्र में वापस आएं',
          'घुटने बाईं ओर गिराएं और 15 सेकंड रुकें'
        ],
        tips: ['बल्लेबाजी से पीठ के तनाव को दूर करता है', 'धीरे और नियंत्रित गति से करें']
      },
      {
        id: 'cricket_recovery_4',
        title: 'कंडरा रोल (Calf Roll)',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'calf_roll',
        steps: [
          'पैर फैलाकर बैठें',
          'दाहिने कंडरे के नीचे टेनिस बॉल रखें',
          'कंडरे को धीरे-धीरे रोल करें',
          'तंग जगहों पर दबाव डालें',
          '1 मिनट बाद बाएं कंडरे पर स्विच करें'
        ],
        tips: ['लंबी फील्डिंग के बाद बढ़िया', 'अंदर और बाहरी कंडरे पर ध्यान दें']
      },
      {
        id: 'cricket_recovery_5',
        title: 'गहरी सांस (Deep Breathing)',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'deep_breathing',
        steps: [
          'आराम से बैठें या लेटें',
          'नाक से 4 गिनती तक गहरी सांस लें',
          '4 गिनती तक सांस रोकें',
          'मुंह से 6 गिनती तक धीरे-धीरे छोड़ें',
          '8-10 बार दोहराएं'
        ],
        tips: ['मांसपेशियों के तनाव को कम करता है', 'मैच के बाद तंत्रिका तंत्र को शांत करता है']
      }
    ]
  },
  football: {
    warmup: [
      {
        id: 'football_warmup_1',
        title: 'हाई नीज के साथ जॉगिंग',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'jogging',
        steps: [
          'जगह पर जॉग करें',
          'घुटनों को कूल्हे की ऊंचाई तक ऊपर उठाएं',
          'पैर की उंगलियों पर उतरें',
          'विपरीत हाथ पंप करें',
          'धीरे-धीरे गति बढ़ाएं'
        ],
        tips: ['रक्त प्रवाह बढ़ाता है', 'पैर की मांसपेशियों को सक्रिय करता है']
      },
      {
        id: 'football_warmup_2',
        title: 'लेटरल शफल्स',
        duration: '45 सेकंड',
        difficulty: 'intermediate',
        image: 'lateral_shuffles',
        steps: [
          'एथलेटिक स्टांस में खड़े हों',
          'जल्दी से दाईं ओर शफल करें',
          'तेजी से दिशा बदलें',
          'जल्दी से बाईं ओर शफल करें',
          'बदलते रहें'
        ],
        tips: ['फुटबॉल में गति पैटर्न की नकल करता है', 'पार्श्व मांसपेशियों को engage करता है']
      },
      {
        id: 'football_warmup_3',
        title: 'हिप सर्कल्स (Hip Circles)',
        duration: '40 सेकंड',
        difficulty: 'beginner',
        image: 'hip_circles',
        steps: [
          'एक पैर पर खड़े हों',
          'दूसरा घुटना कूल्हे की ऊंचाई तक उठाएं',
          'घुटने को गोल-गोल घुमाएं',
          'घड़ी की दिशा में 10 चक्कर करें',
          'दिशा और पैर बदलें'
        ],
        tips: ['हिप गतिशीलता सुधारता है', 'किकिंग तकनीक के लिए जरूरी']
      },
      {
        id: 'football_warmup_4',
        title: 'टखना रोटेशन (Ankle Rotations)',
        duration: '30 सेकंड',
        difficulty: 'beginner',
        image: 'ankle_rotations',
        steps: [
          'पैर फैलाकर या बैठकर खड़े हों',
          'दाएं टखने को गोल-गोल घुमाएं',
          'दोनों दिशाओं में 10 चक्कर करें',
          'बाएं टखने पर स्विच करें',
          'गतिविधि नियंत्रित रखें'
        ],
        tips: ['टखने की चोट से बचाव करता है', 'दिशा बदलने के लिए जरूरी']
      },
      {
        id: 'football_warmup_5',
        title: 'बट किक्स (Butt Kicks)',
        duration: '45 सेकंड',
        difficulty: 'intermediate',
        image: 'butt_kicks',
        steps: [
          'जगह पर जॉग करें',
          'एड़ियों को ग्लूट्स की तरफ लाएं',
          'ऊपरी पैर अपेक्षाकृत स्थिर रखें',
          'हाथ प्राकृतिक रूप से पंप करें',
          '45 सेकंड तक जारी रखें'
        ],
        tips: ['हैमस्ट्रिंग को वार्म करता है', 'कार्डियो वार्म-अप के लिए बढ़िया']
      }
    ],
    recovery: [
      {
        id: 'football_recovery_1',
        title: 'हैमस्ट्रिंग स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'figure_four',
        steps: [
          'दाएं पैर को फैलाकर बैठें',
          'बाएं पैर का तलवा दाएं भीतरी जांघ पर रखें',
          'दाएं पैर की उंगलियों की तरफ पहुंचें',
          '20 सेकंड रुकें',
          'हैमस्ट्रिंग में खिंचाव महसूस करें'
        ],
        tips: ['स्प्रिंटिंग या किकिंग के बाद', 'पीठ सीधी रखें']
      },
      {
        id: 'football_recovery_2',
        title: 'ग्रॉइन स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'hip_flexor',
        steps: [
          'पैर के तलवे एक साथ मिलाकर बैठें',
          'टखने पकड़ें हाथ से',
          'धीरे से घुटनों को फर्श की तरफ दबाएं',
          '20-30 सेकंड रुकें',
          'सांस लें और खिंचाव में आराम करें'
        ],
        tips: ['हिप फ्लेक्सर्स को खोलता है', 'खेलने के बाद जरूरी']
      },
      {
        id: 'football_recovery_3',
        title: 'IT बैंड रोल',
        duration: '2 मिनट',
        difficulty: 'intermediate',
        image: 'calf_roll',
        steps: [
          'दाईं तरफ लेटें',
          'फोम रोलर दाहिने हिप के नीचे रखें',
          'धीरे से घुटने तक रोल करें',
          'बाहरी जांघ पर ध्यान दें',
          '1 मिनट बाद दूसरी तरफ स्विच करें'
        ],
        tips: ['दौड़ने से तनाव कम करता है', 'फुटबॉलर्स में आम तंगी की जगह']
      },
      {
        id: 'football_recovery_4',
        title: 'स्टेप पर कंडरा स्ट्रेच',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'calf_raises',
        steps: [
          'स्टेप पर खड़े हों',
          'एड़ियों को किनारे से नीचे करें',
          'पैर सीधे रखें',
          '20 सेकंड रुकें',
          'पैर की स्थिति बदलें और दोहराएं'
        ],
        tips: ['मैच के बाद जरूरी', 'कंडरे और Achilles को खींचता है']
      },
      {
        id: 'football_recovery_5',
        title: 'आइस बाथ (यदि संभव हो)',
        duration: '10 मिनट',
        difficulty: 'advanced',
        image: 'default',
        steps: [
          'ठंडे पानी और बर्फ से टब भरें',
          'पानी का तापमान 10-15°C होना चाहिए',
          'कूल्हे तक पैर डुबोएं',
          '10-15 मिनट तक रहें',
          'इसके बाद धीरे-धीरे गर्म करें'
        ],
        tips: ['सूजन कम करता है', 'मैच समाप्त होने के 30 मिनट के भीतर सबसे अच्छा']
      }
    ]
  },
  badminton: {
    warmup: [
      {
        id: 'badminton_warmup_1',
        title: 'कलाई रोटेशन (Wrist Rotations)',
        duration: '30 सेकंड',
        difficulty: 'beginner',
        image: 'wrist_rotations',
        steps: [
          'दोनों हाथों को सामने फैलाएं',
          'दोनों मुट्ठी बनाएं',
          'कलाइयों को गोल-गोल घुमाएं',
          'दोनों दिशाओं में 15 चक्कर करें',
          'गतिविधि सुचारू रखें'
        ],
        tips: ['ग्रिप ताकत के लिए जरूरी', 'रेकट से कलाई के तनाव को रोकता है']
      },
      {
        id: 'badminton_warmup_2',
        title: 'शैडो बैडमिंटन',
        duration: '2 मिनट',
        difficulty: 'intermediate',
        image: 'shadow_badminton',
        steps: [
          'फोरहैंड ओवरहेड स्मैश का अभ्यास करें',
          'बैकहैंड क्लियर पर जाएं',
          'ड्रॉप शॉट गतिविधियां करें',
          'नेट प्ले स्टेप्स का अभ्यास करें',
          'गतिविधियां तरल और नियंत्रित रखें'
        ],
        tips: ['खेल-विशिष्ट मांसपेशियों को engage करता है', 'मांसपेशी स्मृति में सुधार करता है']
      },
      {
        id: 'badminton_warmup_3',
        title: 'स्प्लिट स्क्वाट्स',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'split_squats',
        steps: [
          'दाएं पैर को आगे लाकर लंगर बनाएं',
          'पीछे के घुटने को जमीन की तरफ लाएं',
          'सामने का घुटना टखने के ऊपर रखें',
          'ऊपर उठें',
          '1 मिनट तक पैर बदलते रहें'
        ],
        tips: ['तेज गति के लिए पैरों को मजबूत करता है', 'संतुलन सुधारता है']
      },
      {
        id: 'badminton_warmup_4',
        title: 'कंधा रोटेशन (Shoulder Rotations)',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'shoulder_rotations',
        steps: [
          'दोनों हाथों को बड़े चक्कर में घुमाएं',
          'आगे की दिशा में 10 चक्कर करें',
          'दिशा बदलें',
          'पीछे की दिशा में 10 चक्कर करें',
          'कोर engaged रखें'
        ],
        tips: ['ओवरहेड शॉट के लिए कंधे को तैयार करता है', 'रोटेटर कफ चोट से बचाव करता है']
      },
      {
        id: 'badminton_warmup_5',
        title: 'रस्सी कूदना (Jump Rope)',
        duration: '2 मिनट',
        difficulty: 'intermediate',
        image: 'jump_rope',
        steps: [
          'रस्सी के हैंडल दोनों हाथों में पकड़ें',
          'पैर की उंगलियों पर कूदें',
          'छोटे और तेज कूद रखें',
          'नियमित सांस बनाए रखें',
          'धीरे-धीरे गति बढ़ाएं'
        ],
        tips: ['फुटवर्क तैयारी के लिए उत्कृष्ट', 'कंडरा सहनशक्ति बनाता है']
      }
    ],
    recovery: [
      {
        id: 'badminton_recovery_1',
        title: 'गर्दन खिंचाव',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'neck_rolls',
        steps: [
          'सिर को दाईं ओर कान कंधे की तरफ झुकाएं',
          '15 सेकंड रुकें',
          'केंद्र में वापस आएं',
          'बाईं तरफ झुकाएं',
          '15 सेकंड रुकें'
        ],
        tips: ['ओवरहेड शॉट से तनाव दूर करता है', 'ट्रैपेज़ियस मांसपेशियों को खींचता है']
      },
      {
        id: 'badminton_recovery_2',
        title: 'फोरआर्म स्ट्रेच',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'wrist_rotations',
        steps: [
          'दाहिना हाथ फैलाएं, हथेली ऊपर की तरफ',
          'बाएं हाथ से उंगलियों को धीरे से नीचे खींचें',
          '20 सेकंड रुकें',
          'बाएं हाथ पर स्विच करें',
          'फोरआर्म मांसपेशियों में खिंचाव महसूस करें'
        ],
        tips: ['रेकट ग्रिप के बाद जरूरी', 'टेनिस एल्बो जैसी समस्याओं से बचाव करता है']
      },
      {
        id: 'badminton_recovery_3',
        title: 'घुटना से छाती तक',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'figure_four',
        steps: [
          'पीठ के बल लेटें, पैर फैलाए हुए',
          'दाहिना घुटना छाती की तरफ लाएं',
          'दोनों हाथों से जांघ के पीछे पकड़ें',
          '20 सेकंड रुकें',
          'बाएं घुटने पर स्विच करें'
        ],
        tips: ['पीठ के निचले हिस्से के दबाव को दूर करता है', 'ग्लूट्स और हैमस्ट्रिंग को खींचता है']
      },
      {
        id: 'badminton_recovery_4',
        title: 'टखना सर्कल्स',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'ankle_rotations',
        steps: [
          'पैर फैलाकर बैठें',
          'दाहिना पैर जमीन से ऊपर उठाएं',
          'टखने को गोल-गोल घुमाएं',
          'दोनों दिशाओं में 10 चक्कर करें',
          'बाएं टखने पर स्विच करें'
        ],
        tips: ['लंबे कोर्ट मूवमेंट के बाद', 'टखने की अकड़न से बचाव करता है']
      },
      {
        id: 'badminton_recovery_5',
        title: 'आंखों को आराम',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'deep_breathing',
        steps: [
          'आंखों को धीरे से बंद करें',
          'दोनों हथेलियों को बंद आंखों पर रखें',
          '1 मिनट के लिए आराम करें',
          'धीरे से आंखें खोलें',
          'दूर की चीज़ देखें'
        ],
        tips: ['शटल ट्रैकिंग से आंखों के तनाव को कम करता है', 'ऑप्टिक नर्व्स को आराम देता है']
      }
    ]
  },
  running: {
    warmup: [
      {
        id: 'running_warmup_1',
        title: 'वॉक से जॉग तक',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'walk_to_jog',
        steps: [
          'तेज चाल से शुरू करें',
          'धीरे-धीरे गति बढ़ाएं',
          'हल्की जॉगिंग में बदलें',
          'सांस नियंत्रित रखें',
          'आसान दौड़ने की गति तक पहुंचें'
        ],
        tips: ['कभी भी ठंडे से दौड़ना शुरू न करें', 'मांसपेशियों को धीरे-धीरे गर्म करने देता है']
      },
      {
        id: 'running_warmup_2',
        title: 'पैर झूल (Leg Swings)',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'leg_swings',
        steps: [
          'दीवार या बाड़ पकड़ें',
          'दाएं पैर को आगे-पीछे झुलाएं',
          'पैर अपेक्षाकृत सीधा रखें',
          '15 झूल करें',
          'बाएं पैर पर स्विच करें'
        ],
        tips: ['स्ट्राइड लंबाई सुधारता है', 'हिप फ्लेक्सर्स को सक्रिय करता है']
      },
      {
        id: 'running_warmup_3',
        title: 'वॉकिंग लंग्स',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'walking_lunges',
        steps: [
          'दाएं पैर को आगे लाकर लंगर बनाएं',
          'जब तक दोनों घुटने 90 डिग्री पर न आएं तब तक नीचे जाएं',
          'सामने के पैर से धक्का दें',
          'बाएं पैर को आगे लाएं',
          'बदलते रहें'
        ],
        tips: ['ग्लूट्स और क्वाड्स को सक्रिय करता है', 'दौड़ने की प्रभावशीलता सुधारता है']
      },
      {
        id: 'running_warmup_4',
        title: 'कंडरे रेज (Calf Raises)',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'calf_raises',
        steps: [
          'पैर कूल्हे की चौड़ाई पर खड़े हों',
          'पैर की उंगलियों पर ऊपर उठें',
          'ऊपर 2 सेकंड रुकें',
          'एड़ियों को वापस नीचे करें',
          '15-20 बार दोहराएं'
        ],
        tips: ['कंडरा मांसपेशियों को जगाता है', 'Achilles तनाव से बचाव करता है']
      },
      {
        id: 'running_warmup_5',
        title: 'साइड स्टेप्स',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'side_steps',
        steps: [
          'पैर साथ रखकर खड़े हों',
          'दाएं पैर को किनारे पर ले जाएं',
          'बाएं पैर को मिलाएं',
          'फिर बाएं पैर को किनारे पर ले जाएं',
          'बदलते रहें'
        ],
        tips: ['हिप एबडक्टर्स को engage करता है', 'असमान भूमि के लिए तैयार करता है']
      }
    ],
    recovery: [
      {
        id: 'running_recovery_1',
        title: 'आगे झुकना (Forward Fold)',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'forward_fold',
        steps: [
          'पैर कूल्हे की चौड़ाई पर खड़े हों',
          'कूल्हों से टॉर्सो नीचे करें',
          'हाथ लटकाएं या कोहनी पकड़ें',
          'पैर थोड़े मुड़े रखें',
          'गर्दन और कंधों को आराम दें'
        ],
        tips: ['हैमस्ट्रिंग और कंडरे को खींचता है', 'पीठ के निचले हिस्से के तनाव को दूर करता है']
      },
      {
        id: 'running_recovery_2',
        title: 'फिगर फोर स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'figure_four',
        steps: [
          'घुटने मोड़कर पीठ के बल लेटें',
          'दाहिना टखना बाएं घुटने पर रखें',
          'बाएं पैर को जमीन से उठाएं',
          'बाएं जांघ को छाती की तरफ खींचें',
          'हर तरफ 20 सेकंड रुकें'
        ],
        tips: ['पीरिफॉर्मिस और ग्लूट्स को target करता है', 'साइटिक तनाव दूर करता है']
      },
      {
        id: 'running_recovery_3',
        title: 'IT बैंड स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'hip_flexor',
        steps: [
          'दाएं पैर को बाएं पैर के ऊपर क्रॉस करें',
          'टॉर्सो धीरे से दाईं ओर झुकाएं',
          'दाहिना हाथ ऊपर की तरफ ले जाएं',
          'दाएं पैर के बाहरी हिस्से में खिंचाव महसूस करें',
          '20 सेकंड रुकें, दूसरी तरफ स्विच करें'
        ],
        tips: ['दौड़ने वालों में आम समस्या वाली जगह', 'फोम रोलिंग के बाद खिंचाव करें']
      },
      {
        id: 'running_recovery_4',
        title: 'हिप फ्लेक्सर स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'hip_flexor',
        steps: [
          'दाएं घुटने के बल बैठें',
          'बाएं पैर को आगे ले जाएं',
          'धीरे से कूल्हों को आगे करें',
          'टॉर्सो सीधा रखें',
          'हर तरफ 20 सेकंड रुकें'
        ],
        tips: ['तंग हिप फ्लेक्सर्स पीठ दर्द करते हैं', 'लंबी दौड़ के बाद जरूरी']
      },
      {
        id: 'running_recovery_5',
        title: 'बॉल पर पैर रोल करें',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'calf_roll',
        steps: [
          'कुर्सी पर बैठें या खड़े हों',
          'दाहिने पैर के नीचे टेनिस बॉल रखें',
          'पैर को धीरे-धीरे बॉल पर रोल करें',
          'गर्दन और एड़ी पर ध्यान दें',
          '1 मिनट बाद पैर बदलें'
        ],
        tips: ['प्लांटर फैसिए तनाव दूर करता है', 'पैर का परिसंचरण सुधारता है']
      }
    ]
  },
  basketball: {
    warmup: [
      {
        id: 'basketball_warmup_1',
        title: 'जंपिंग जैक्स',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'jumping_jacks',
        steps: [
          'पैर साथ, हाथ बगल में',
          'पैर फैलाते हुए हाथ ऊपर करें',
          'शुरुआती स्थिति में वापस कूदें',
          'निरंतर लय बनाए रखें',
          '1 मिनट तक जारी रखें'
        ],
        tips: ['पूर्ण शरीर वार्म-अप', 'हृदय गति धीरे-धीरे बढ़ाता है']
      },
      {
        id: 'basketball_warmup_2',
        title: 'डिफेंसिव स्टांस स्लाइड्स',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'defensive_slides',
        steps: [
          'डिफेंसिव स्टांस में जाएं',
          'कूल्हे नीचे और घुटने मुड़े रखें',
          'दाईं ओर स्लाइड करें',
          'तेजी से दिशा बदलें',
          'बाईं ओर स्लाइड करें'
        ],
        tips: ['कोर्ट कवरेज के लिए जरूरी', 'पार्श्व तेजी बनाता है']
      },
      {
        id: 'basketball_warmup_3',
        title: 'छाती स्ट्रेच',
        duration: '30 सेकंड',
        difficulty: 'beginner',
        image: 'shoulder_stretch',
        steps: [
          'दाहिना हाथ छाती के आर-पार लाएं',
          'बाएं हाथ से हाथ को जगह पर रखें',
          'कंधा नीचे रखें',
          '15 सेकंड रुकें',
          'बाएं हाथ पर स्विच करें'
        ],
        tips: ['शूटिंग के लिए कंधे को तैयार करता है', 'पोस्टीरियर डेल्टॉइड को खींचता है']
      },
      {
        id: 'basketball_warmup_4',
        title: 'टॉर्सो ट्विस्ट्स',
        duration: '40 सेकंड',
        difficulty: 'beginner',
        image: 'torso_twist_basketball',
        steps: [
          'पैर कंधे की चौड़ाई पर खड़े हों',
          'हाथ कमर पर रखें',
          'टॉर्सो पूरी तरह दाईं ओर मोड़ें',
          'केंद्र में वापस आएं',
          'बाईं ओर पूरी तरह मोड़ें',
          'हर तरफ 10 बार दोहराएं'
        ],
        tips: ['जंपिंग और लैंडिंग के लिए कोर तैयार करता है', 'स्पाइनल मांसपेशियों को ढीला करता है']
      },
      {
        id: 'basketball_warmup_5',
        title: 'टखना हॉप्स',
        duration: '45 सेकंड',
        difficulty: 'intermediate',
        image: 'ankle_hops',
        steps: [
          'दोनों पैर पर खड़े हों',
          'पैर की उंगलियों पर हल्के-हल्के कूदें',
          'गतिविधि छोटी और तेज रखें',
          'जगह पर रहें',
          '45 सेकंड तक जारी रखें'
        ],
        tips: ['कंडरा मांसपेशियों को सक्रिय करता है', 'टखने की स्थिरता सुधारता है']
      }
    ],
    recovery: [
      {
        id: 'basketball_recovery_1',
        title: 'घुटने छाती तक',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'figure_four',
        steps: [
          'पीठ के बल लेटें, पैर फैलाए',
          'दोनों घुटने छाती की तरफ लाएं',
          'हाथों से पिंडलियां पकड़ें',
          'धीरे से करीब खींचें',
          '30 सेकंड रुकें'
        ],
        tips: ['पीठ को आराम देता है', 'ग्लूट्स को खींचता है']
      },
      {
        id: 'basketball_recovery_2',
        title: 'दरवाज़े से छाती खिंचाव',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'shoulder_stretch',
        steps: [
          'दरवाज़े में खड़े हों',
          'दोनों अग्रभाग दरवाज़े की चौखट पर रखें',
          'एक पैर आगे ले जाएं',
          'धीरे से खिंचाव में आएं',
          'हर तरफ 30 सेकंड रुकें'
        ],
        tips: ['झुकने के बाद छाती खोलता है', 'ओवरहेड एथलीटों के लिए बढ़िया']
      },
      {
        id: 'basketball_recovery_3',
        title: 'बैठकर हैमस्ट्रिंग स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'figure_four',
        steps: [
          'दाएं पैर फैलाकर बैठें',
          'बाएं पैर का तलवा दाएं भीतरी जांघ पर रखें',
          'कूल्हों से आगे झुकें',
          'पीठ सीधी रखें',
          'हर तरफ 20 सेकंड रुकें'
        ],
        tips: ['जंपिंग और लैंडिंग के बाद', 'हैमस्ट्रिंग अकड़न से बचाव करता है']
      },
      {
        id: 'basketball_recovery_4',
        title: 'रिस्ट फ्लेक्सर स्ट्रेच',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'wrist_rotations',
        steps: [
          'दाहिना हाथ फैलाएं, हथेली ऊपर',
          'बाएं हाथ से उंगलियों को नीचे खींचें',
          'अंदरूनी फोरआर्म में खिंचाव महसूस करें',
          '20 सेकंड रुकें',
          'हाथ बदलें'
        ],
        tips: ['ड्रिबलिंग और पासिंग के बाद', 'रिस्ट तनाव से बचाव करता है']
      },
      {
        id: 'basketball_recovery_5',
        title: 'घुटनों पर बर्फ (यदि सूजन हो)',
        duration: '15 मिनट',
        difficulty: 'beginner',
        image: 'default',
        steps: [
          'बर्फ के पैक को तौलिये में लपेटें',
          'दर्द वाले घुटने(ों) पर रखें',
          'यदि संभव हो तो ऊपर उठाएं',
          '15 मिनट के लिए लगाएं',
          'कभी भी बर्फ सीधे त्वचा पर न लगाएं'
        ],
        tips: ['सूजन कम करता है', 'खेलने के 30 मिनट के भीतर सबसे अच्छा']
      }
    ]
  },
  tennis: {
    warmup: [
      {
        id: 'tennis_warmup_1',
        title: 'रेकट स्विंग्स',
        duration: '2 मिनट',
        difficulty: 'beginner',
        image: 'racket_swings',
        steps: [
          'रेकट को ढीले से पकड़ें',
          'फोरहैंड स्विंग का अभ्यास करें',
          'बैकहैंड पर जाएं',
          'सर्विस मोशन जोड़ें',
          'गतिविधि सुचारू और नियंत्रित रखें'
        ],
        tips: ['बाहों की मांसपेशियों को धीरे-धीरे जगाता है', 'मांसपेशी स्मृति में सुधार करता है']
      },
      {
        id: 'tennis_warmup_2',
        title: 'शैडो टेनिस',
        duration: '2 मिनट',
        difficulty: 'intermediate',
        image: 'shadow_badminton',
        steps: [
          'रेडी पोजीशन का अभ्यास करें',
          'फोरहैंड स्टांस पर जाएं',
          'बैकहैंड पर ट्रांज़िशन करें',
          'वॉली स्टेप्स जोड़ें',
          'ओवरहेड स्मैश शामिल करें'
        ],
        tips: ['खेल-विशिष्ट गतिविधियों को engage करता है', 'फुटवर्क पैटर्न तैयार करता है']
      },
      {
        id: 'tennis_warmup_3',
        title: 'डायनामिक कलाई सर्कल्स',
        duration: '30 सेकंड',
        difficulty: 'beginner',
        image: 'wrist_rotations',
        steps: [
          'रेकट को दोनों हाथों में पकड़ें',
          'कलाइयों को गोल-गोल घुमाएं',
          'घड़ी की दिशा में 10 चक्कर करें',
          '10 चक्कर उल्टी दिशा में',
          'ग्रिप ढीला रखें'
        ],
        tips: ['टेनिस एल्बो से बचाव करता है', 'फोरआर्म मांसपेशियों को गर्म करता है']
      },
      {
        id: 'tennis_warmup_4',
        title: 'साइड लंग स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'walking_lunges',
        steps: [
          'पैर चौड़ा करके खड़े हों',
          'वज़न दाएं पैर पर ले जाएं',
          'घुटना मोड़ें, बाएं पैर सीधा रखें',
          'भीतरी जांघ में खिंचाव महसूस करें',
          '15 सेकंड रुकें, दूसरी तरफ स्विच करें'
        ],
        tips: ['हिप फ्लेक्सर्स खोलता है', 'वाइड शॉट के लिए जरूरी']
      },
      {
        id: 'tennis_warmup_5',
        title: 'स्प्रिंट स्टार्ट्स',
        duration: '1 मिनट',
        difficulty: 'intermediate',
        image: 'sprint_starts',
        steps: [
          'स्प्लिट स्टांस में आएं',
          'सामने की ओर विस्फोट करें',
          '5 तेज कदम लें',
          'धीमा करें और रुकें',
          '5 बार दोहराएं'
        ],
        tips: ['कोर्ट स्प्रिंटिंग की नकल करता है', 'फास्ट-ट्विच मांसपेशियों को सक्रिय करता है']
      }
    ],
    recovery: [
      {
        id: 'tennis_recovery_1',
        title: 'टेनिस एल्बो स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'wrist_rotations',
        steps: [
          'हाथ फैलाएं, हथेली नीचे',
          'दूसरे हाथ से उंगलियों को धीरे से पीछे खींचें',
          'बाहरी फोरआर्म में खिंचाव महसूस करें',
          '20 सेकंड रुकें',
          'हाथ बदलें'
        ],
        tips: ['टेनिस एल्बो से बचाव करता है', 'हर सत्र के बाद करें']
      },
      {
        id: 'tennis_recovery_2',
        title: 'रोटेटर कफ स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'shoulder_rotations',
        steps: [
          'रेकट को क्षैतिज रूप से पीठ के पीछे पकड़ें',
          'दूसरे हाथ से धीरे से नीचे खींचें',
          'हाथ अपेक्षाकृत सीधे रखें',
          'कंधे के सामने खिंचाव महसूस करें',
          '20 सेकंड रुकें'
        ],
        tips: ['सर्विस के बाद जरूरी', 'कंधे की समस्या से बचाव करता है']
      },
      {
        id: 'tennis_recovery_3',
        title: 'दीवार के विरुद्ध क्वाड स्ट्रेच',
        duration: '1 मिनट',
        difficulty: 'beginner',
        image: 'quad_stretch',
        steps: [
          'दीवार की तरफ मुंह करके खड़े हों',
          'संतुलन के लिए दीवार पकड़ें',
          'दाहिना घुटना मोड़ें, टखना पकड़ें',
          'एड़ी को ग्लूट्स की तरफ खींचें',
          'हर पैर 20 सेकंड रुकें'
        ],
        tips: ['लंबे दौड़ के बाद', 'क्वाड्स को पूरी तरह खींचता है']
      },
      {
        id: 'tennis_recovery_4',
        title: 'बैक स्क्रैच स्ट्रेच',
        duration: '45 सेकंड',
        difficulty: 'beginner',
        image: 'shoulder_stretch',
        steps: [
          'दाहिना हाथ कंधे के ऊपर ले जाएं',
          'बाएं हाथ को पीठ के पीछे ले जाएं',
          'उंगलियों को मिलाने की कोशिश करें',
          '15 सेकंड रुकें',
          'हाथ की स्थिति बदलें'
        ],
        tips: ['कंधे के जोड़ को खोलता है', 'ऊपरी पीठ के तनाव को दूर करता है']
      },
      {
        id: 'tennis_recovery_5',
        title: 'कूल डाउन वॉक',
        duration: '3 मिनट',
        difficulty: 'beginner',
        image: 'walk_to_jog',
        steps: [
          'आखिरी पॉइंट के बाद धीरे-धीरे चलें',
          'सांस धीरे-धीरे धीमी होने दें',
          '3 मिनट तक चलना जारी रखें',
          'हाथों को आराम दें',
          'हल्का झूलता मोशन रखें'
        ],
        tips: ['रक्त के जमाव को रोकता है', 'पोस्ट-एक्सरसाइज चक्कर आने से बचाव करता है']
      }
    ]
  }
};

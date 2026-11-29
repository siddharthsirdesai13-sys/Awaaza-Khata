(function (root) {
  'use strict';

  var DEVANAGARI_DIGITS = {
    '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
    '५': '5', '६': '6', '७': '7', '८': '8', '९': '9'
  };

  var KANNADA_DIGITS = {
    '೦': '0', '೧': '1', '೨': '2', '೩': '3', '೪': '4',
    '೫': '5', '೬': '6', '೭': '7', '೮': '8', '೯': '9'
  };

  var UNIT_WORDS = {
    // Zero
    'zero': 0, 'shunya': 0, 'शून्य': 0, 'ಸೊನ್ನೆ': 0,

    // English 1-19 & tens
    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
    'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
    'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
    'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90,

    // Hindi / Hinglish 1-99
    'ek': 1, 'aik': 1, 'एक': 1,
    'do': 2, 'दो': 2,
    'teen': 3, 'tin': 3, 'तीन': 3,
    'char': 4, 'chaar': 4, 'चार': 4,
    'paanch': 5, 'panch': 5, 'पांच': 5, 'पाँच': 5,
    'chhe': 6, 'che': 6, 'chhah': 6, 'छह': 6, 'छः': 6, 'छे': 6,
    'saat': 7, 'sat': 7, 'सात': 7,
    'aath': 8, 'ath': 8, 'आठ': 8,
    'nau': 9, 'no': 9, 'नौ': 9,
    'das': 10, 'dus': 10, 'दस': 10,
    'gyarah': 11, 'gyara': 11, 'ग्यारह': 11,
    'barah': 12, 'bara': 12, 'बारह': 12,
    'terah': 13, 'tera': 13, 'तेरह': 13,
    'chaudah': 14, 'chauda': 14, 'चौदह': 14,
    'pandrah': 15, 'pandra': 15, 'पंद्रह': 15, 'पन्द्रह': 15,
    'solah': 16, 'sola': 16, 'सोलह': 16,
    'satrah': 17, 'satra': 17, 'सत्रह': 17,
    'atharah': 18, 'athara': 18, 'अठारह': 18,
    'unnis': 19, 'unees': 19, 'उन्नीस': 19,
    'bees': 20, 'bis': 20, 'बीस': 20,
    'ikkis': 21, 'ikees': 21, 'इक्कीस': 21,
    'bais': 22, 'baais': 22, 'बाईस': 22,
    'teis': 23, 'teees': 23, 'तेईस': 23,
    'chaubis': 24, 'chobis': 24, 'चौबीस': 24,
    'pachis': 25, 'pachchis': 25, 'पच्चीस': 25,
    'chhabbis': 26, 'chabbis': 26, 'छब्बीस': 26,
    'sattais': 27, 'satais': 27, 'सत्ताईस': 27,
    'atthais': 28, 'athais': 28, 'अट्ठाईस': 28,
    'untis': 29, 'untees': 29, 'उनतीस': 29,
    'tees': 30, 'tis': 30, 'तीस': 30,
    'paintis': 35, 'paintees': 35, 'पैंतीस': 35,
    'chalis': 40, 'chaalis': 40, 'चालीस': 40,
    'paintalis': 45, 'pentalis': 45, 'पैंतालीस': 45,
    'pachas': 50, 'pachaas': 50, 'पचास': 50,
    'pachpan': 55, 'पचपन': 55,
    'saath': 60, 'sath': 60, 'साठ': 60,
    'painsath': 65, 'पैंसठ': 65,
    'sattar': 70, 'satar': 70, 'सत्तर': 70,
    'pachhattar': 75, 'पिचहत्तर': 75, 'पचहत्तर': 75,
    'assi': 80, 'asi': 80, 'अस्सी': 80,
    'pachasi': 85, 'पचासी': 85,
    'nabbe': 90, 'nabe': 90, 'नब्बे': 90,
    'pachanwe': 95, 'पचानवे': 95,

    // Marathi numbers (Devanagari + Roman)
    'don': 2, 'दोन': 2,
    'पाच': 5, 'pach': 5,
    'सहा': 6, 'saha': 6,
    'दहा': 10, 'daha': 10,
    'अकरा': 11, 'akara': 11,
    'पंधरा': 15, 'pandhra': 15,
    'सोळा': 16, 'sola': 16,
    'वीस': 20, 'vees': 20,
    'पंचवीस': 25, 'panchvis': 25,
    'पस्तीस': 35, 'pastis': 35,
    'चाळीस': 40, 'chalis_mr': 40,
    'पंचेचाळीस': 45, 'panchechalis': 45,
    'पन्नास': 50, 'pannas': 50,
    'ऐंशी': 80, 'ainshi': 80,
    'नव्वद': 90, 'navvad': 90,
    'दोनशे': 200, 'donshe': 200,
    'तीनशे': 300, 'teenshe': 300,
    'चारशे': 400, 'charshe': 400,
    'पाचशे': 500, 'pachshe': 500,
    'सहाशे': 600, 'sahashe': 600,
    'सातशे': 700, 'satshe': 700,
    'आठशे': 800, 'athshe': 800,
    'नऊशे': 900, 'naushe': 900,

    // Kannada numbers (Kannada script + Roman)
    'ಒಂದು': 1, 'ondu': 1,
    'ಎರಡು': 2, 'eradu': 2,
    'ಮೂರು': 3, 'mooru': 3,
    'ನಾಲ್ಕು': 4, 'naalku': 4,
    'ಐದು': 5, 'aidu': 5,
    'ಆರು': 6, 'aaru': 6,
    'ಏಳು': 7, 'elu': 7,
    'ಎಂಟು': 8, 'entu': 8,
    'ಒಂಬತ್ತು': 9, 'ombattu': 9,
    'ಹತ್ತು': 10, 'hattu': 10,
    'ಹನ್ನೊಂದು': 11, 'hannondu': 11,
    'ಹನ್ನೆರಡು': 12, 'hanneradu': 12,
    'ಹದಿನೈದು': 15, 'hadinaidu': 15,
    'ಇಪ್ಪತ್ತು': 20, 'ippattu': 20,
    'ಇಪ್ಪತ್ತೈದು': 25, 'ippattaidu': 25,
    'ಮೂವತ್ತು': 30, 'moovattu': 30,
    'ಮೂವತ್ತೈದು': 35, 'moovattaidu': 35,
    'ನಲವತ್ತು': 40, 'nalavattu': 40,
    'ನಲವತ್ತೈದು': 45, 'nalavattaidu': 45,
    'ಐವತ್ತು': 50, 'aivattu': 50,
    'ಅರವತ್ತು': 60, 'aravattu': 60,
    'ಎಪ್ಪತ್ತು': 70, 'eppattu': 70,
    'ಎಂಬತ್ತು': 80, 'embattu': 80,
    'ತೊಂಬತ್ತು': 90, 'tombattu': 90,
    'ಇನ್ನೂರು': 200, 'innooru': 200,
    'ಮುನ್ನೂರು': 300, 'munnooru': 300,
    'ನಾನೂರು': 400, 'ನಾಲ್ಕುನೂರು': 400, 'naanooru': 400,
    'ಐನೂರು': 500, 'ainooru': 500,
    'ಆರುನೂರು': 600, 'aarunooru': 600,
    'ಏಳುನೂರು': 700, 'elunooru': 700,
    'ಎಂಟುನೂರು': 800, 'entunooru': 800,
    'ಒಂಬೈನೂರು': 900, 'ombainooru': 900
  };

  var MULTIPLIERS = {
    // 100
    'sau': 100, 'so': 100, 'hundred': 100, 'सौ': 100,
    'shambhar': 100, 'शंभर': 100, 'शे': 100, 'she': 100,
    'nooru': 100, 'noora': 100, 'ನೂರು': 100, 'ನೂರಾ': 100, 'ನೂರ': 100,
    // 1000
    'hazaar': 1000, 'hazar': 1000, 'hajaar': 1000, 'hajar': 1000,
    'thousand': 1000, 'k': 1000, 'हजार': 1000, 'हज़ार': 1000,
    'saavira': 1000, 'savira': 1000, 'ಸಾವಿರ': 1000, 'ಸಾವಿರದ': 1000,
    // 100000
    'lakh': 100000, 'lac': 100000, 'लाख': 100000, 'ಲಕ್ಷ': 100000
  };

  var FRACTIONS = {
    'dedh': 1.5, 'डेढ़': 1.5, 'डेढ': 1.5, 'deed': 1.5, 'दीड': 1.5,
    'onduvare': 1.5, 'ಒಂದೂವರೆ': 1.5,
    'dhai': 2.5, 'dhaai': 2.5, 'ढाई': 2.5, 'adich': 2.5, 'अडीच': 2.5,
    'eraduvare': 2.5, 'ಎರಡೂವರೆ': 2.5,
    'sava': 1.25, 'sawa': 1.25, 'सवा': 1.25, 'savva': 1.25, 'सव्वा': 1.25,
    'ardha': 0.5, 'अर्धा': 0.5, 'ಅರ್ಧ': 0.5, 'half': 0.5
  };

  var HALF_PLUS = {
    'saadhe': 0.5, 'sadhe': 0.5, 'साढ़े': 0.5, 'साढे': 0.5, 'sade': 0.5, 'साडे': 0.5
  };

  var QUARTER_MINUS = {
    'paune': -0.25, 'pone': -0.25, 'पौने': -0.25, 'pavne': -0.25
  };

  var UNIT_ALIASES = {
    'kg': 'kg', 'kilo': 'kg', 'kilos': 'kg', 'kilogram': 'kg', 'kilograms': 'kg',
    'किलो': 'kg', 'किग्रा': 'kg', 'किग्रॅ': 'kg', 'ಕೆಜಿ': 'kg', 'ಕಿಲೋ': 'kg', 'ಕಿಲೊ': 'kg',
    'g': 'g', 'gm': 'g', 'gms': 'g', 'gram': 'g', 'grams': 'g', 'ग्राम': 'g', 'ग्रॅम': 'g', 'ಗ್ರಾಂ': 'g',
    'l': 'L', 'litre': 'L', 'litres': 'L', 'liter': 'L', 'liters': 'L',
    'लीटर': 'L', 'लिटर': 'L', 'ಲೀಟರ್': 'L', 'ಲಿಟರ್': 'L',
    'ml': 'ml', 'millilitre': 'ml', 'milliliter': 'ml', 'मिली': 'ml', 'ಮಿಲಿ': 'ml',
    'packet': 'packet', 'packets': 'packet', 'pkt': 'packet', 'pack': 'packet',
    'पैकेट': 'packet', 'पॅकेट': 'packet', 'ಪ್ಯಾಕೆಟ್': 'packet',
    'dozen': 'dozen', 'darjan': 'dozen', 'दर्जन': 'dozen', 'डझन': 'dozen', 'ಡಜನ್': 'dozen',
    'piece': 'piece', 'pieces': 'piece', 'pc': 'piece', 'pcs': 'piece', 'nag': 'piece',
    'पीस': 'piece', 'नग': 'piece', 'ಪೀಸ್': 'piece', 'ತುಂಡು': 'piece',
    'bottle': 'bottle', 'botal': 'bottle', 'बोतल': 'bottle', 'बाटली': 'bottle', 'ಬಾಟಲಿ': 'bottle',
    'dabba': 'dabba', 'box': 'dabba', 'डिब्बा': 'dabba', 'ಡಬ್ಬಿ': 'dabba'
  };

  var CURRENCY_WORDS = new Set([
    'rupaye', 'rupaya', 'rupee', 'rupees', 'rs', 'inr',
    'रुपये', 'रुपए', 'रुपया', 'रुपैये', 'रुपयांची', 'रुपयांचा', 'रुपयाचे', 'रुपयेचे',
    'ರೂಪಾಯಿ', 'ರೂಪಾಯಿಗಳ', 'ರೂ'
  ]);

  var ITEM_DICTIONARY = {
    'chawal': 'Chawal', 'chaawal': 'Chawal', 'rice': 'Chawal', 'चावल': 'Chawal', 'तांदूळ': 'Chawal', 'tandul': 'Chawal', 'ಅಕ್ಕಿ': 'Chawal', 'akki': 'Chawal',
    'atta': 'Atta', 'aata': 'Atta', 'flour': 'Atta', 'आटा': 'Atta', 'पीठ': 'Atta', 'कणिक': 'Atta', 'ಹಿಟ್ಟು': 'Atta', 'hittu': 'Atta',
    'tel': 'Tel', 'oil': 'Tel', 'तेल': 'Tel', 'ಎಣ್ಣೆ': 'Tel', 'enne': 'Tel',
    'cheeni': 'Cheeni', 'chini': 'Cheeni', 'sugar': 'Cheeni', 'shakkar': 'Cheeni', 'चीनी': 'Cheeni', 'शक्कर': 'Cheeni', 'साखर': 'Cheeni', 'sakhar': 'Cheeni', 'ಸಕ್ಕರೆ': 'Cheeni', 'sakkare': 'Cheeni',
    'namak': 'Namak', 'salt': 'Namak', 'नमक': 'Namak', 'मीठ': 'Namak', 'meeth': 'Namak', 'ಉಪ್ಪು': 'Namak', 'uppu': 'Namak',
    'dal': 'Dal', 'daal': 'Dal', 'lentils': 'Dal', 'दाल': 'Dal', 'डाळ': 'Dal', 'ಬೇಳೆ': 'Dal', 'bele': 'Dal',
    'chai': 'Chai', 'tea': 'Chai', 'चाय': 'Chai', 'चहा': 'Chai', 'ಚಹಾ': 'Chai',
    'chai patti': 'Chai Patti', 'chaipatti': 'Chai Patti', 'tea leaves': 'Chai Patti', 'चाय पत्ती': 'Chai Patti', 'चायपत्ती': 'Chai Patti', 'चहा पावडर': 'Chai Patti', 'चहापत्ती': 'Chai Patti', 'ಚಹಾ ಪುಡಿ': 'Chai Patti',
    'doodh': 'Doodh', 'dudh': 'Doodh', 'milk': 'Doodh', 'दूध': 'Doodh', 'ಹಾಲು': 'Doodh', 'haalu': 'Doodh',
    'sabun': 'Sabun', 'soap': 'Sabun', 'साबुन': 'Sabun', 'साबण': 'Sabun', 'ಸಾಬೂನು': 'Sabun', 'saboonu': 'Sabun',
    'biscuit': 'Biscuit', 'biscuits': 'Biscuit', 'biskut': 'Biscuit', 'बिस्कुट': 'Biscuit', 'बिस्किट': 'Biscuit', 'बिस्कीट': 'Biscuit', 'ಬಿಸ್ಕೆಟ್': 'Biscuit', 'ಬಿಸ್ಕತ್ತು': 'Biscuit',
    'mirch': 'Mirch', 'mirchi': 'Mirch', 'chilli': 'Mirch', 'मिर्च': 'Mirch', 'मिर्ची': 'Mirch', 'मिरची': 'Mirch', 'ಮೆಣಸು': 'Mirch',
    'haldi': 'Haldi', 'turmeric': 'Haldi', 'हल्दी': 'Haldi', 'हळद': 'Haldi', 'ಅರಿಶಿನ': 'Haldi',
    'jeera': 'Jeera', 'cumin': 'Jeera', 'जीरा': 'Jeera', 'जिरे': 'Jeera', 'ಜೀರಿಗೆ': 'Jeera',
    'besan': 'Besan', 'बेसन': 'Besan', 'ಕಡಲೆ ಹಿಟ್ಟು': 'Besan',
    'suji': 'Suji', 'sooji': 'Suji', 'rava': 'Suji', 'सूजी': 'Suji', 'रवा': 'Suji', 'ರವೆ': 'Suji',
    'maida': 'Maida', 'मैदा': 'Maida', 'ಮೈದಾ': 'Maida',
    'ghee': 'Ghee', 'घी': 'Ghee', 'तूप': 'Ghee', 'tup': 'Ghee', 'ತುಪ್ಪ': 'Ghee', 'tuppa': 'Ghee',
    'poha': 'Poha', 'पोहा': 'Poha', 'पोहे': 'Poha', 'ಅವಲಕ್ಕಿ': 'Poha',
    'maggi': 'Maggi', 'मैगी': 'Maggi', 'मॅगी': 'Maggi', 'ಮ್ಯಾಗಿ': 'Maggi',
    'bread': 'Bread', 'ब्रेड': 'Bread', 'पाव': 'Bread', 'ಬ್ರೆಡ್': 'Bread',
    'anda': 'Anda', 'ande': 'Anda', 'egg': 'Anda', 'eggs': 'Anda', 'अंडा': 'Anda', 'अंडे': 'Anda', 'अंडी': 'Anda', 'ಮೊಟ್ಟೆ': 'Anda',
    'aloo': 'Aloo', 'alu': 'Aloo', 'potato': 'Aloo', 'आलू': 'Aloo', 'बटाटा': 'Aloo', 'ಆಲೂಗಡ್ಡೆ': 'Aloo',
    'pyaz': 'Pyaz', 'pyaaz': 'Pyaz', 'onion': 'Pyaz', 'प्याज': 'Pyaz', 'कांदा': 'Pyaz', 'ಈರುಳ್ಳಿ': 'Pyaz',
    'tamatar': 'Tamatar', 'tomato': 'Tamatar', 'टमाटर': 'Tamatar', 'टोमॅटो': 'Tamatar', 'ಟೊಮೇಟೊ': 'Tamatar',
    'masala': 'Masala', 'मसाला': 'Masala', 'ಮಸಾಲೆ': 'Masala',
    'surf': 'Surf', 'detergent': 'Surf', 'सर्फ': 'Surf', 'ಸರ್ಫ್': 'Surf',
    'machis': 'Machis', 'matchbox': 'Machis', 'माचिस': 'Machis', 'काडीपेटी': 'Machis', 'ಬೆಂಕಿಪೊಟ್ಟಣ': 'Machis'
  };

  // Explicit small transliteration table for common customer names across Devanagari & Kannada
  var NATIVE_NAME_TABLE = {
    'शर्मा': 'Sharma', 'शरमा': 'Sharma', 'ಶರ್ಮಾ': 'Sharma', 'ಶರ್ಮ': 'Sharma',
    'मीना': 'Meena', 'मिना': 'Meena', 'ಮೀನಾ': 'Meena', 'ಮೀನ': 'Meena',
    'रमेश': 'Ramesh', 'ರಮೇಶ್': 'Ramesh', 'ರಮೇಶ': 'Ramesh',
    'सुनीता': 'Sunita', 'सुनिता': 'Sunita', 'ಸುನೀತಾ': 'Sunita', 'ಸುನಿತಾ': 'Sunita',
    'विक्रम': 'Vikram', 'ವಿಕ್ರಮ್': 'Vikram', 'ವಿಕ್ರಂ': 'Vikram',
    'अमित': 'Amit', 'ಅಮಿತ್': 'Amit',
    'अनिल': 'Anil', 'ಅನಿಲ್': 'Anil',
    'राहुल': 'Rahul', 'ರಾಹುಲ್': 'Rahul',
    'प्रिया': 'Priya', 'ಪ್ರಿಯಾ': 'Priya',
    'सुरेश': 'Suresh', 'ಸುರೇಶ್': 'Suresh',
    'राजेश': 'Rajesh', 'ರಾಜೇಶ್': 'Rajesh'
  };

  var CREDIT_KEYWORDS = [
    'udhaar', 'udhar', 'udhaari', 'udhari', 'liya', 'liye', 'li', 'lena', 'credit', 'took', 'borrowed',
    'उधार', 'उधारी', 'लिया', 'लिए', 'ली', 'लेना',
    'घेतले', 'घेतली', 'घेतला', 'घेतल्या', 'ghetle', 'ghetli', 'ghetla',
    'ಸಾಲ', 'ತೆಗೆದುಕೊಂಡರು', 'ತೆಗೆದುಕೊಂಡ', 'ತೆಗೆದುಕೊಂಡಳು', 'ತಗೊಂಡರು', 'ತಗೊಂಡ', 'saala', 'tagondru'
  ];

  var CREDIT_PHRASES = [
    'le gaya', 'le gayi', 'legaya', 'legayi', 'gave credit',
    'ले गया', 'ले गई', 'उधारी घेतली'
  ];

  var PAYMENT_KEYWORDS = [
    'wapas', 'vapas', 'waapas', 'vapasi', 'diye', 'diya', 'di', 'jama', 'chukaya', 'chukaye', 'chuka',
    'paid', 'pay', 'received', 'returned', 'settled', 'clear', 'cleared',
    'वापस', 'दिए', 'दिये', 'दिया', 'दी', 'जमा', 'चुकाया', 'चुकाए',
    'परत', 'दिले', 'दिली', 'दिला', 'फेडले', 'parat', 'dile',
    'ಹಿಂದಿರುಗಿಸಿದರು', 'ಹಿಂದಿರುಗಿಸಿದ', 'ಕೊಟ್ಟರು', 'ಕೊಟ್ಟ', 'ಜಮಾ', 'ಪಾವತಿ', 'ತೀರಿಸಿದರು', 'hindirugisidaru', 'kottaru'
  ];

  var PAYMENT_PHRASES = [
    'de gaya', 'de gayi', 'gave back', 'wapas kiya', 'wapas kiye',
    'दे गया', 'दे गई', 'वापस किया', 'वापस किए',
    'परत दिले', 'परत केले', 'जमा केले', 'जमा केला'
  ];

  var QUERY_KEYWORDS = [
    'kitna', 'kitne', 'kitni', 'baaki', 'baki', 'bakaya', 'balance', 'due', 'hisab', 'hisaab',
    'batao', 'bataiye', 'batana', 'owe', 'owes', 'pending', 'remaining', 'total', 'kul',
    'कितना', 'कितने', 'कितनी', 'बाकी', 'बकाया', 'हिसाब', 'बताओ', 'बताइए', 'कुल', 'टोटल',
    'किती', 'शिल्लक', 'हिशोब', 'एकूण', 'kiti', 'shillak', 'hishob', 'ekun',
    'ಎಷ್ಟು', 'ಬಾಕಿ', 'ಲೆಕ್ಕ', 'ಒಟ್ಟು', 'eshtu', 'lekka', 'ottu'
  ];

  var QUERY_PHRASES = [
    'how much', 'total due', 'kitna hai', 'kitna baaki', 'kitna baki',
    'कितना है', 'कितना बाकी', 'किती बाकी', 'किती शिल्लक', 'ಎಷ್ಟು ಬಾಕಿ'
  ];

  var ITEM_QUERY_PHRASES = [
    'kya kya liya', 'kya liya', 'kya kya bika', 'kya bika', 'kya bike',
    'what did', 'items bought', 'items sold', 'sold today',
    'क्या क्या लिया', 'क्या लिया', 'क्या क्या बिका', 'क्या बिका', 'क्या बिके',
    'काय काय घेतले', 'काय घेतले', 'काय काय विकले', 'काय विकले', 'kay kay ghetle', 'kay kay vikle',
    'ಏನೇನು ತೆಗೆದುಕೊಂಡರು', 'ಏನು ತೆಗೆದುಕೊಂಡರು', 'ಏನೇನು ತಗೊಂಡರು', 'ಏನೇನು ಮಾರಾಟವಾಯಿತು', 'ಏನು ಮಾರಾಟ', 'ಏನು ಬಿಕರಿ'
  ];

  var ITEM_QUERY_TOKENS = new Set([
    'items', 'saman', 'saamaan', 'bika', 'bike', 'kharida', 'khareeda', 'bought', 'sold',
    'सामान', 'बिका', 'बिके', 'खरीदा',
    'वस्तू', 'विकले', 'विकली',
    'ಸಾಮಾನು', 'ಮಾರಾಟ', 'ಮಾರಾಟವಾಯಿತು', 'ಬಿಕರಿ'
  ]);

  var NON_CUSTOMER_WORDS = new Set([
    'aaj', 'kal', 'abhi', 'total', 'kul', 'sabka', 'sab', 'all', 'today', 'overall',
    'shop', 'dukaan', 'dukan', 'khata', 'ledger', 'udhaar', 'udhar', 'paisa', 'paise',
    'rupaye', 'rs', 'inr', 'how', 'much', 'is', 'the', 'mein', 'me', 'se', 'par',
    'kya', 'kitna', 'baaki', 'baki', 'hai',
    'आज', 'कल', 'अभी', 'कुल', 'सबका', 'सब', 'टोटल', 'दुकान', 'खाता', 'उधार', 'पैसा', 'पैसे',
    'किती', 'शिल्लक', 'एकूण', 'सगळे',
    'ಇಂದು', 'ಇವತ್ತು', 'ಎಲ್ಲಾ', 'ಒಟ್ಟು', 'ಎಷ್ಟು', 'ಬಾಕಿ', 'ಇದೆ', 'ಸಾಲ'
  ]);

  var LEADING_FILLERS = new Set([
    'aaj', 'abhi', 'kal', 'bhai', 'arre', 'are', 'sun', 'suno', 'please',
    'today', 'now', 'hey', 'ok', 'okay',
    'जी', 'आज', 'अभी', 'कल', 'भाई', 'अरे', 'सुनो', 'इंदु', 'ಇಂದು', 'ಇವತ್ತು'
  ]);

  var TRAILING_POSTPOSITIONS = new Set([
    'ka', 'ke', 'ki', 'mein', 'me', 'par', 'se',
    'का', 'के', 'की', 'में', 'पर', 'से',
    'चा', 'ची', 'चे', 'च्या', 'ला', 'मधून',
    'ದ', 'ಗೆ', 'ರ', 'ಕ್ಕೆ', 'ಗಳ'
  ]);

  var SINGLE_DIGIT_WORDS = {
    'zero': '0', 'oh': '0', 'o': '0', 'shunya': '0', 'शून्य': '0', 'ಸೊನ್ನೆ': '0',
    'one': '1', 'ek': '1', 'aik': '1', 'एक': '1', 'ಒಂದು': '1', 'ondu': '1',
    'two': '2', 'do': '2', 'don': '2', 'दो': '2', 'दोन': '2', 'ಎರಡು': '2', 'eradu': '2',
    'three': '3', 'teen': '3', 'tin': '3', 'तीन': '3', 'ಮೂರು': '3', 'mooru': '3',
    'four': '4', 'char': '4', 'chaar': '4', 'चार': '4', 'ನಾಲ್ಕು': '4', 'naalku': '4',
    'five': '5', 'paanch': '5', 'panch': '5', 'pach': '5', 'पांच': '5', 'पाँच': '5', 'पाच': '5', 'ಐದು': '5', 'aidu': '5',
    'six': '6', 'chhe': '6', 'che': '6', 'chhah': '6', 'saha': '6', 'छह': '6', 'छः': '6', 'छे': '6', 'सहा': '6', 'ಆರು': '6', 'aaru': '6',
    'seven': '7', 'saat': '7', 'sat': '7', 'सात': '7', 'ಏಳು': '7', 'elu': '7',
    'eight': '8', 'aath': '8', 'ath': '8', 'आठ': '8', 'ಎಂಟು': '8', 'entu': '8',
    'nine': '9', 'nau': '9', 'no': '9', 'नौ': '9', 'नऊ': '9', 'ಒಂಬತ್ತು': '9', 'ombattu': '9'
  };

  var PHONE_KEYWORDS = [
    'number', 'phone', 'mobile', 'mob', 'whatsapp',
    'नंबर', 'नम्बर', 'फोन', 'फ़ोन', 'मोबाइल',
    'क्रमांक', 'भ्रमणध्वनी',
    'ನಂಬರ್', 'ಫೋನ್', 'ಮೊಬೈಲ್', 'ಸಂಖ್ಯೆ'
  ];

  var REMINDER_KEYWORDS = [
    'reminder', 'reminders', 'remind',
    'रिमाइंडर', 'रिमाईंडर', 'रिमाइन्डर', 'स्मरण',
    'ರಿಮೈಂಡರ್', 'ನೆನಪು'
  ];

  var REMINDER_ALL_WORDS = new Set([
    'sabko', 'sabhi', 'sab', 'all', 'everyone', 'everybody', 'queue',
    'सबको', 'सभी', 'सब', 'सगळ्यांना', 'सर्वांना',
    'ಎಲ್ಲರಿಗೂ', 'ಎಲ್ಲಾ', 'ಎಲ್ಲರಿಗೆ'
  ]);

  var REMINDER_COUNT_WORDS = [
    'kitno', 'kitne', 'kitna', 'kitni', 'how many', 'count', 'many',
    'कितनों', 'कितने', 'कितना', 'किती', 'जणांना',
    'ಎಷ್ಟು', 'ಜನರಿಗೆ'
  ];

  var EXPORT_CSV_DIRECT_WORDS = [
    'csv', 'backup', 'export',
    'बैकअप', 'बॅकअप', 'सीएसवी', 'निर्यात',
    'ಬ್ಯಾಕಪ್'
  ];

  var DOWNLOAD_WORDS = [
    'download', 'डाउनलोड', 'ಡೌನ್ಲೋಡ್', 'ಡೌನ್‌ಲೋಡ್'
  ];

  var SUMMARY_WORDS = [
    'summary', 'daily', 'hisab', 'hisaab', 'khata', 'ledger', 'report',
    'दैनिक', 'हिसाब', 'हिशोब', 'खाता', 'सारांश',
    'ದೈನಂದಿನ', 'ಸಾರಾಂಶ'
  ];

  var MONTHLY_QUERY_WORDS = [
    'monthly', 'month', 'mahine', 'mahina', '30',
    'मासिक', 'महीने', 'महिना', 'महिन्याचा', 'महिन्याचे',
    'ತಿಂಗಳ', 'ತಿಂಗಳು', 'ಮಾಸಿಕ'
  ];

  var TARGET_KEYWORDS = [
    'target', 'goal', 'लक्ष्य', 'टारगेट', 'उद्दिष्ट', 'ಗುರಿ', 'ಟಾರ್ಗೆಟ್'
  ];

  var DEVANAGARI_VOWELS = {
    'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo',
    'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'अं': 'an', 'अः': 'ah'
  };

  var DEVANAGARI_MATRAS = {
    'ा': 'a', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo',
    'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au',
    'ं': 'n', 'ँ': 'n', 'ः': 'h'
  };

  var DEVANAGARI_CONSONANTS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
    'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v',
    'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
    'ळ': 'l',
    'क़': 'q', 'ख़': 'kh', 'ग़': 'gh', 'ज़': 'z', 'ड़': 'r', 'ढ़': 'rh', 'फ़': 'f'
  };

  var KANNADA_VOWELS = {
    'ಅ': 'a', 'ಆ': 'aa', 'ಇ': 'i', 'ಈ': 'ee', 'ಉ': 'u', 'ಊ': 'oo',
    'ಋ': 'ri', 'ಎ': 'e', 'ಏ': 'e', 'ಐ': 'ai', 'ಒ': 'o', 'ಓ': 'o', 'ಔ': 'au'
  };

  var KANNADA_MATRAS = {
    'ಾ': 'a', 'ಿ': 'i', 'ೀ': 'ee', 'ು': 'u', 'ೂ': 'oo',
    'ೃ': 'ri', 'ೆ': 'e', 'ೇ': 'e', 'ೈ': 'ai', 'ೊ': 'o', 'ೋ': 'o', 'ೌ': 'au',
    'ಂ': 'm', 'ಃ': 'h'
  };

  var KANNADA_CONSONANTS = {
    'ಕ': 'k', 'ಖ': 'kh', 'ಗ': 'g', 'ಘ': 'gh', 'ಙ': 'ng',
    'ಚ': 'ch', 'ಛ': 'chh', 'ಜ': 'j', 'ಝ': 'jh', 'ಞ': 'ny',
    'ಟ': 't', 'ಠ': 'th', 'ಡ': 'd', 'ಢ': 'dh', 'ಣ': 'n',
    'ತ': 't', 'ಥ': 'th', 'ದ': 'd', 'ಧ': 'dh', 'ನ': 'n',
    'ಪ': 'p', 'ಫ': 'ph', 'ಬ': 'b', 'ಭ': 'bh', 'ಮ': 'm',
    'ಯ': 'y', 'ರ': 'r', 'ಲ': 'l', 'ವ': 'v',
    'ಶ': 'sh', 'ಷ': 'sh', 'ಸ': 's', 'ಹ': 'h', 'ಳ': 'l'
  };

  function hasDevanagari(str) {
    return /[\u0900-\u097F]/.test(str);
  }

  function hasKannada(str) {
    return /[\u0C80-\u0CFF]/.test(str);
  }

  function hasNativeScript(str) {
    return hasDevanagari(str) || hasKannada(str);
  }

  function convertNativeDigits(str) {
    return String(str)
      .replace(/[०-९]/g, function (ch) { return DEVANAGARI_DIGITS[ch] || ch; })
      .replace(/[೦-೯]/g, function (ch) { return KANNADA_DIGITS[ch] || ch; });
  }

  function transliterateWord(word) {
    if (Object.prototype.hasOwnProperty.call(NATIVE_NAME_TABLE, word)) {
      return NATIVE_NAME_TABLE[word];
    }

    if (!hasNativeScript(word)) {
      return word;
    }

    var isKan = hasKannada(word);
    var VOWELS = isKan ? KANNADA_VOWELS : DEVANAGARI_VOWELS;
    var MATRAS = isKan ? KANNADA_MATRAS : DEVANAGARI_MATRAS;
    var CONSONANTS = isKan ? KANNADA_CONSONANTS : DEVANAGARI_CONSONANTS;
    var HALANT = isKan ? '್' : '्';
    var NUKTA = isKan ? '' : '़';

    var chars = Array.from(word);
    var out = '';
    var i = 0;

    while (i < chars.length) {
      var ch = chars[i];
      var next = chars[i + 1];

      if (NUKTA && next === NUKTA && CONSONANTS[ch + next]) {
        ch = ch + next;
        i += 1;
        next = chars[i + 1];
      }

      if (VOWELS[ch]) {
        out += VOWELS[ch];
        i += 1;
        continue;
      }

      if (CONSONANTS[ch]) {
        var base = CONSONANTS[ch];
        if (next === HALANT) {
          out += base;
          i += 2;
          continue;
        }
        if (next && MATRAS[next] !== undefined) {
          if (next === 'ं' || next === 'ँ' || next === 'ः' || next === 'ಂ' || next === 'ಃ') {
            out += base + 'a' + MATRAS[next];
          } else {
            out += base + MATRAS[next];
          }
          i += 2;
          continue;
        }
        var isLastChar = i === chars.length - 1;
        out += isLastChar ? base : base + 'a';
        i += 1;
        continue;
      }

      if (MATRAS[ch]) {
        out += MATRAS[ch];
        i += 1;
        continue;
      }

      if (ch === HALANT || ch === NUKTA) {
        i += 1;
        continue;
      }

      out += ch;
      i += 1;
    }

    return out;
  }

  function transliterateNative(text) {
    return String(text)
      .split(/\s+/)
      .map(transliterateWord)
      .join(' ')
      .trim();
  }

  function phoneticNormalize(name) {
    return String(name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .replace(/ee/g, 'i')
      .replace(/oo/g, 'u')
      .replace(/aa/g, 'a')
      .replace(/ph/g, 'f')
      .replace(/v/g, 'w')
      .replace(/sh/g, 's')
      .replace(/z/g, 'j')
      .replace(/kh/g, 'k')
      .replace(/gh/g, 'g')
      .replace(/bh/g, 'b')
      .replace(/dh/g, 'd')
      .replace(/th/g, 't')
      .replace(/chh/g, 'ch')
      .replace(/(.)\1+/g, '$1');
  }

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = [i];
    for (var j = 0; j <= n; j++) dp[0][j] = j;
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        dp[r][c] = Math.min(dp[r - 1][c] + 1, dp[r][c - 1] + 1, dp[r - 1][c - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function titleCase(str) {
    return String(str || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(function (w) {
        if (hasNativeScript(w)) return w;
        return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
      })
      .join(' ');
  }

  function stripHonorifics(nameStr) {
    var tokens = String(nameStr || '').trim().split(/\s+/).filter(Boolean);
    while (tokens.length > 0 && LEADING_FILLERS.has(tokens[0].toLowerCase())) {
      tokens.shift();
    }
    tokens = tokens.filter(function (tok) {
      var low = tok.toLowerCase();
      return (
        low !== 'ji' &&
        low !== 'jee' &&
        tok !== 'जी' &&
        tok !== 'जि' &&
        tok !== 'यांनी' &&
        tok !== 'साहेब' &&
        tok !== 'ಅವರು' &&
        tok !== 'ಜಿ'
      );
    });
    return tokens.join(' ').trim();
  }

  function resolveCustomerName(rawCandidate, existingCustomers) {
    var cleaned = stripHonorifics(rawCandidate);
    if (!cleaned) return null;

    var isNative = hasNativeScript(cleaned);
    var tableMatch = NATIVE_NAME_TABLE[cleaned] || null;
    var latinCandidate = tableMatch || (isNative ? transliterateNative(cleaned) : cleaned);

    var candidateLower = latinCandidate.toLowerCase();
    var candidatePhonetic = phoneticNormalize(latinCandidate);

    if (!candidatePhonetic) return null;

    var list = Array.isArray(existingCustomers) ? existingCustomers : [];
    var customerNames = list
      .map(function (item) {
        return typeof item === 'string' ? item : (item && item.name ? item.name : '');
      })
      .filter(Boolean);

    // 1. Exact match against existing customers
    for (var i = 0; i < customerNames.length; i++) {
      if (customerNames[i].toLowerCase() === candidateLower) {
        return customerNames[i];
      }
    }

    // 2. Phonetic match against existing customers
    for (var j = 0; j < customerNames.length; j++) {
      if (phoneticNormalize(customerNames[j]) === candidatePhonetic) {
        return customerNames[j];
      }
    }

    // 3. Fuzzy phonetic match against existing customers
    var bestMatch = null;
    var bestDist = Infinity;
    for (var k = 0; k < customerNames.length; k++) {
      var existingPhon = phoneticNormalize(customerNames[k]);
      var maxAllowed = Math.max(candidatePhonetic.length, existingPhon.length) >= 6 ? 2 : 1;
      var dist = levenshtein(candidatePhonetic, existingPhon);
      if (dist <= maxAllowed && dist < bestDist) {
        bestDist = dist;
        bestMatch = customerNames[k];
      }
    }
    if (bestMatch) return bestMatch;

    // 4. Transliteration table hit (e.g. शर्मा/ಶರ್ಮಾ -> Sharma)
    if (tableMatch) return tableMatch;

    // 5. Unknown names: keep native-script names as spoken; title-case Latin names
    if (isNative) {
      return cleaned;
    }

    return titleCase(cleaned);
  }

  function tokenNumericValue(tok) {
    var low = tok.toLowerCase().replace(/\.$/, '');
    if (/^\d+(?:\.\d+)?$/.test(low)) {
      return parseFloat(low);
    }
    if (Object.prototype.hasOwnProperty.call(UNIT_WORDS, low)) {
      return UNIT_WORDS[low];
    }
    if (Object.prototype.hasOwnProperty.call(UNIT_WORDS, tok)) {
      return UNIT_WORDS[tok];
    }
    return null;
  }

  function tryParseNumberSequence(tokens, startIdx) {
    var idx = startIdx;
    var total = 0;
    var current = 0;
    var matchedAny = false;

    while (idx < tokens.length) {
      var tok = tokens[idx];
      var low = tok.toLowerCase().replace(/\.$/, '');

      if (Object.prototype.hasOwnProperty.call(FRACTIONS, low) || Object.prototype.hasOwnProperty.call(FRACTIONS, tok)) {
        var fracVal = FRACTIONS[low] !== undefined ? FRACTIONS[low] : FRACTIONS[tok];
        var nextTok = tokens[idx + 1] ? tokens[idx + 1].toLowerCase().replace(/\.$/, '') : '';
        if (nextTok && Object.prototype.hasOwnProperty.call(MULTIPLIERS, nextTok)) {
          total += fracVal * MULTIPLIERS[nextTok];
          idx += 2;
          matchedAny = true;
          continue;
        } else {
          current += fracVal;
          idx += 1;
          matchedAny = true;
          continue;
        }
      }

      if (Object.prototype.hasOwnProperty.call(HALF_PLUS, low) || Object.prototype.hasOwnProperty.call(HALF_PLUS, tok)) {
        var nextVal = tokens[idx + 1] ? tokenNumericValue(tokens[idx + 1]) : null;
        if (nextVal !== null) {
          var multTok = tokens[idx + 2] ? tokens[idx + 2].toLowerCase().replace(/\.$/, '') : '';
          if (multTok && Object.prototype.hasOwnProperty.call(MULTIPLIERS, multTok)) {
            total += (nextVal + 0.5) * MULTIPLIERS[multTok];
            idx += 3;
            matchedAny = true;
            continue;
          } else {
            current += nextVal + 0.5;
            idx += 2;
            matchedAny = true;
            continue;
          }
        }
      }

      if (Object.prototype.hasOwnProperty.call(QUARTER_MINUS, low)) {
        var pNextVal = tokens[idx + 1] ? tokenNumericValue(tokens[idx + 1]) : null;
        if (pNextVal !== null) {
          var pMultTok = tokens[idx + 2] ? tokens[idx + 2].toLowerCase().replace(/\.$/, '') : '';
          if (pMultTok && Object.prototype.hasOwnProperty.call(MULTIPLIERS, pMultTok)) {
            total += (pNextVal - 0.25) * MULTIPLIERS[pMultTok];
            idx += 3;
            matchedAny = true;
            continue;
          } else {
            current += pNextVal - 0.25;
            idx += 2;
            matchedAny = true;
            continue;
          }
        }
      }

      if (Object.prototype.hasOwnProperty.call(MULTIPLIERS, low) || Object.prototype.hasOwnProperty.call(MULTIPLIERS, tok)) {
        var mult = MULTIPLIERS[low] !== undefined ? MULTIPLIERS[low] : MULTIPLIERS[tok];
        if (current === 0 && !matchedAny) current = 1;
        if (mult >= 1000) {
          total += (current || 1) * mult;
          current = 0;
        } else {
          current = (current || 1) * mult;
        }
        idx += 1;
        matchedAny = true;
        continue;
      }

      var numVal = tokenNumericValue(tok);
      if (numVal !== null) {
        current += numVal;
        idx += 1;
        matchedAny = true;
        continue;
      }

      if ((low === 'and' || low === 'aur' || low === 'और' || low === 'आणि' || low === 'ಮತ್ತು') && matchedAny && tokens[idx + 1]) {
        var ahead = tokens[idx + 1].toLowerCase().replace(/\.$/, '');
        if (
          tokenNumericValue(ahead) !== null ||
          Object.prototype.hasOwnProperty.call(MULTIPLIERS, ahead) ||
          Object.prototype.hasOwnProperty.call(FRACTIONS, ahead)
        ) {
          idx += 1;
          continue;
        }
      }

      break;
    }

    if (!matchedAny) return null;
    return { value: total + current, length: idx - startIdx };
  }

  function normalizeNumberInput(input) {
    return convertNativeDigits(String(input || ''))
      .replace(/[₹]/g, ' ')
      .replace(/(\d+),(\d+)/g, '$1$2')
      .replace(/(\d+)\s*\/-/g, '$1')
      .replace(/\b(\d+(?:\.\d+)?)\s*k\b/gi, '$1 k')
      .replace(/\brs\.?\s*/gi, ' ')
      .replace(/[?!।"'()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseAmount(input) {
    if (!input) return null;
    var normalized = normalizeNumberInput(input);
    var rawTokens = normalized.replace(/,/g, ' ').split(/\s+/).filter(Boolean);
    var bestAmount = null;
    var i = 0;
    while (i < rawTokens.length) {
      var consumed = tryParseNumberSequence(rawTokens, i);
      if (consumed && consumed.value > 0) {
        if (bestAmount === null || consumed.value > bestAmount) {
          bestAmount = consumed.value;
        }
        i += consumed.length;
      } else {
        i += 1;
      }
    }
    return bestAmount !== null ? Math.round(bestAmount * 100) / 100 : null;
  }

  function containsAnyToken(tokens, keywordList) {
    for (var i = 0; i < tokens.length; i++) {
      if (keywordList.indexOf(tokens[i]) !== -1) return true;
    }
    return false;
  }

  function containsAnyPhrase(lowerText, phraseList) {
    for (var i = 0; i < phraseList.length; i++) {
      if (lowerText.indexOf(phraseList[i]) !== -1) return true;
    }
    return false;
  }

  function extractNameBeforeMarkers(tokens, markers, existingCustomers) {
    for (var i = 0; i < tokens.length; i++) {
      var low = tokens[i].toLowerCase();
      if (markers.indexOf(low) !== -1 || markers.indexOf(tokens[i]) !== -1) {
        var slice = tokens.slice(0, i);
        var filtered = slice.filter(function (w) {
          var wl = w.toLowerCase();
          return !NON_CUSTOMER_WORDS.has(wl) && !NON_CUSTOMER_WORDS.has(w);
        });
        filtered = filtered.filter(function (w) {
          return (
            tokenNumericValue(w) === null &&
            !Object.prototype.hasOwnProperty.call(MULTIPLIERS, w.toLowerCase())
          );
        });
        if (filtered.length > 0) {
          return {
            name: resolveCustomerName(filtered.join(' '), existingCustomers),
            markerIndex: i
          };
        }
        return { name: null, markerIndex: i };
      }
    }
    return { name: null, markerIndex: -1 };
  }

  function extractEnglishName(tokens, existingCustomers) {
    for (var i = 0; i < tokens.length - 1; i++) {
      var low = tokens[i].toLowerCase();
      if (low === 'from' || low === 'to') {
        var rest = [];
        for (var j = i + 1; j < tokens.length; j++) {
          var w = tokens[j];
          var wl = w.toLowerCase();
          if (
            CREDIT_KEYWORDS.indexOf(wl) !== -1 ||
            PAYMENT_KEYWORDS.indexOf(wl) !== -1 ||
            QUERY_KEYWORDS.indexOf(wl) !== -1 ||
            tokenNumericValue(w) !== null
          ) {
            break;
          }
          if (!NON_CUSTOMER_WORDS.has(wl)) rest.push(w);
        }
        if (rest.length > 0) {
          return resolveCustomerName(rest.join(' '), existingCustomers);
        }
      }
    }

    var verbMarkers = ['paid', 'pay', 'took', 'borrowed', 'returned', 'gave', 'owe', 'owes', 'balance', 'due', 'bought', 'buy'];
    for (var k = 0; k < tokens.length; k++) {
      if (verbMarkers.indexOf(tokens[k].toLowerCase()) !== -1 && k > 0) {
        var before = tokens.slice(0, k).filter(function (w) {
          var wl = w.toLowerCase();
          return (
            !NON_CUSTOMER_WORDS.has(wl) &&
            !LEADING_FILLERS.has(wl) &&
            wl !== 'does' && wl !== 'did' && wl !== 'has' &&
            wl !== 'for' && wl !== 'of' && wl !== 'what' &&
            tokenNumericValue(w) === null
          );
        });
        if (before.length > 0) {
          return resolveCustomerName(before.join(' '), existingCustomers);
        }
      }
    }
    return null;
  }

  function normalizeItemName(rawName) {
    var cleaned = String(rawName || '').trim().replace(/\s+/g, ' ');
    if (!cleaned) return '';
    var low = cleaned.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(ITEM_DICTIONARY, low)) {
      return ITEM_DICTIONARY[low];
    }
    if (Object.prototype.hasOwnProperty.call(ITEM_DICTIONARY, cleaned)) {
      return ITEM_DICTIONARY[cleaned];
    }
    return titleCase(cleaned);
  }

  function stripCreditTailAndSpokenTotal(bodyText) {
    var text = bodyText.trim();
    var spokenTotal = null;

    var totalMatch = text.match(/(?:^|[\s,])(?:kul|total|कुल|टोटल|एकूण|ಒಟ್ಟು)\s+([0-9]+(?:\.[0-9]+)?|[a-zA-Z\u0900-\u097F\u0C80-\u0CFF\s]+?)(?=\s+(?:ka|ke|ki|का|के|की|ची|चे|ದ|udhaar|udhar|उधार|उधारी|साला|liya|लिया|घेतले|ತೆಗೆದುಕೊಂಡರು|credit|rupaye|रुपये|ರೂಪಾಯಿ)|$)/i);
    if (totalMatch) {
      var candidateAmt = parseAmount(totalMatch[1]);
      if (candidateAmt !== null && candidateAmt > 0) {
        spokenTotal = candidateAmt;
        text = (text.slice(0, totalMatch.index) + ' ' + text.slice(totalMatch.index + totalMatch[0].length)).trim();
      }
    }

    var tailRegex = /(?:\s+(?:ka|ke|ki|का|के|की|ची|चे|चा|ದ))?\s*(?:udhaar|udhar|udhaari|udhari|saala|उधार|उधारी|साला|ಸಾಲ|ಸಾಲವನ್ನು)?\s*(?:le gaya|le gayi|legaya|legayi|liya|liye|li|took|borrowed|credit|ghetle|ghetli|ghetla|tagondru|ले गया|ले गई|लिया|लिए|ली|घेतले|घेतली|घेतला|ತೆಗೆದುಕೊಂಡರು|ತೆಗೆದುಕೊಂಡ|ತಗೊಂಡರು)+\s*$/i;
    text = text.replace(tailRegex, '').trim();
    text = text.replace(/^(?:took|borrowed|credit|bought)\s+/i, '').trim();

    return { body: text, spokenTotal: spokenTotal };
  }

  function tokenizeSegment(segText) {
    var clean = convertNativeDigits(segText)
      .replace(/[₹]/g, ' ₹ ')
      .replace(/\brs\.?\s*/gi, ' rs ')
      .replace(/[?!।"'()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    return clean.split(/\s+/).filter(Boolean);
  }

  function parseItemSegment(segText) {
    var tokens = tokenizeSegment(segText);
    if (tokens.length === 0) return null;

    while (
      tokens.length > 0 &&
      (TRAILING_POSTPOSITIONS.has(tokens[tokens.length - 1].toLowerCase()) ||
        TRAILING_POSTPOSITIONS.has(tokens[tokens.length - 1]))
    ) {
      tokens.pop();
    }
    if (tokens.length === 0) return null;

    var chunks = [];
    var i = 0;
    while (i < tokens.length) {
      var tok = tokens[i];
      var low = tok.toLowerCase();

      if (tok === '₹' || CURRENCY_WORDS.has(low) || CURRENCY_WORDS.has(tok)) {
        chunks.push({ kind: 'CURRENCY', text: tok });
        i += 1;
        continue;
      }

      if (Object.prototype.hasOwnProperty.call(UNIT_ALIASES, low) || Object.prototype.hasOwnProperty.call(UNIT_ALIASES, tok)) {
        var canonicalUnit = UNIT_ALIASES[low] || UNIT_ALIASES[tok];
        chunks.push({ kind: 'UNIT', unit: canonicalUnit, text: tok });
        i += 1;
        continue;
      }

      var numSeq = tryParseNumberSequence(tokens, i);
      if (numSeq && numSeq.value > 0) {
        chunks.push({ kind: 'NUM', value: numSeq.value });
        i += numSeq.length;
        continue;
      }

      if (TRAILING_POSTPOSITIONS.has(low) || TRAILING_POSTPOSITIONS.has(tok)) {
        i += 1;
        continue;
      }

      chunks.push({ kind: 'WORD', text: tok });
      i += 1;
    }

    var wordChunks = chunks.filter(function (c) { return c.kind === 'WORD'; });
    if (wordChunks.length === 0) return null;

    var qty = 1;
    var unit = '';
    var price = null;
    var usedIndices = new Set();

    for (var u = 0; u < chunks.length; u++) {
      if (chunks[u].kind === 'UNIT') {
        unit = chunks[u].unit;
        usedIndices.add(u);
        if (u > 0 && chunks[u - 1].kind === 'NUM') {
          qty = chunks[u - 1].value;
          usedIndices.add(u - 1);
        }
        break;
      }
    }

    var remainingNums = [];
    for (var n = 0; n < chunks.length; n++) {
      if (chunks[n].kind === 'NUM' && !usedIndices.has(n)) {
        var hasCurrencyNext = chunks[n + 1] && chunks[n + 1].kind === 'CURRENCY';
        var hasCurrencyPrev = n > 0 && chunks[n - 1].kind === 'CURRENCY';
        remainingNums.push({
          idx: n,
          value: chunks[n].value,
          hasCurrency: hasCurrencyNext || hasCurrencyPrev
        });
      }
    }

    if (!unit && remainingNums.length >= 2) {
      if (remainingNums[0].hasCurrency && !remainingNums[remainingNums.length - 1].hasCurrency) {
        price = remainingNums[0].value;
        usedIndices.add(remainingNums[0].idx);
      } else {
        qty = remainingNums[0].value;
        usedIndices.add(remainingNums[0].idx);
        price = remainingNums[remainingNums.length - 1].value;
        usedIndices.add(remainingNums[remainingNums.length - 1].idx);
      }
    } else if (remainingNums.length >= 1) {
      var candidate = remainingNums[remainingNums.length - 1];
      var firstWordIdx = chunks.findIndex(function (c) { return c.kind === 'WORD'; });
      if (unit || candidate.hasCurrency || candidate.idx > firstWordIdx) {
        price = candidate.value;
        usedIndices.add(candidate.idx);
      } else {
        qty = candidate.value;
        usedIndices.add(candidate.idx);
      }
    }

    var nameTokens = [];
    for (var w = 0; w < chunks.length; w++) {
      if (chunks[w].kind === 'WORD' && !usedIndices.has(w)) {
        nameTokens.push(chunks[w].text);
      }
    }

    var itemName = normalizeItemName(nameTokens.join(' '));
    if (!itemName) return null;

    return {
      name: itemName,
      qty: Math.round(qty * 100) / 100,
      unit: unit,
      price: price !== null ? Math.round(price * 100) / 100 : null
    };
  }

  function mergeDuplicateItems(items) {
    var merged = [];
    var indexByKey = {};

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var key = item.name.toLowerCase() + '|' + (item.unit || '').toLowerCase();
      if (Object.prototype.hasOwnProperty.call(indexByKey, key)) {
        var existing = merged[indexByKey[key]];
        existing.qty = Math.round((existing.qty + item.qty) * 100) / 100;
        if (existing.price !== null && item.price !== null) {
          existing.price = Math.round((existing.price + item.price) * 100) / 100;
        } else {
          existing.price = null;
        }
      } else {
        indexByKey[key] = merged.length;
        merged.push({
          name: item.name,
          qty: item.qty,
          unit: item.unit,
          price: item.price
        });
      }
    }

    return merged;
  }

  function parseCreditItems(afterMarkerText) {
    var stripped = stripCreditTailAndSpokenTotal(afterMarkerText);
    var body = stripped.body;
    var spokenTotal = stripped.spokenTotal;

    if (!body) {
      return { items: [], spokenTotal: spokenTotal };
    }

    var rawSegments = body
      .split(/\s*,\s*|\s+(?:aur|and|और|आणि|ಮತ್ತು)\s+/i)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    if (rawSegments.length === 0) {
      return { items: [], spokenTotal: spokenTotal };
    }

    var parsedItems = [];
    for (var i = 0; i < rawSegments.length; i++) {
      var item = parseItemSegment(rawSegments[i]);
      if (item) {
        parsedItems.push(item);
      }
    }

    if (parsedItems.length === 0) {
      return { items: [], spokenTotal: spokenTotal };
    }

    var hasAnyPrice = parsedItems.some(function (it) { return it.price !== null; });
    var hasAnyUnit = parsedItems.some(function (it) { return Boolean(it.unit); });
    var hasKnownItem = parsedItems.some(function (it) {
      var low = it.name.toLowerCase();
      return Object.prototype.hasOwnProperty.call(ITEM_DICTIONARY, low);
    });

    if (!hasAnyPrice && !hasAnyUnit && !hasKnownItem) {
      return { items: [], spokenTotal: spokenTotal };
    }

    return {
      items: mergeDuplicateItems(parsedItems),
      spokenTotal: spokenTotal
    };
  }

  function extractPhoneDigits(tokens) {
    var digits = '';
    for (var i = 0; i < tokens.length; i++) {
      var raw = tokens[i];
      var low = raw.toLowerCase().replace(/[^a-z0-9+\u0900-\u097F\u0C80-\u0CFF]/g, '');
      if (!low) continue;

      if ((low === 'double' || low === 'triple') && i + 1 < tokens.length) {
        var nextTok = tokens[i + 1];
        var nextLow = nextTok.toLowerCase();
        var repDigit = null;
        if (/^\d$/.test(nextLow)) repDigit = nextLow;
        else if (Object.prototype.hasOwnProperty.call(SINGLE_DIGIT_WORDS, nextLow)) repDigit = SINGLE_DIGIT_WORDS[nextLow];
        else if (Object.prototype.hasOwnProperty.call(SINGLE_DIGIT_WORDS, nextTok)) repDigit = SINGLE_DIGIT_WORDS[nextTok];
        if (repDigit !== null) {
          var times = low === 'triple' ? 3 : 2;
          for (var t = 0; t < times; t++) digits += repDigit;
          i += 1;
          continue;
        }
      }

      var onlyDigits = raw.replace(/\D/g, '');
      if (onlyDigits.length > 0 && /^\+?[\d\-().]+$/.test(raw)) {
        digits += onlyDigits;
        continue;
      }

      if (Object.prototype.hasOwnProperty.call(SINGLE_DIGIT_WORDS, low)) {
        digits += SINGLE_DIGIT_WORDS[low];
      } else if (Object.prototype.hasOwnProperty.call(SINGLE_DIGIT_WORDS, raw)) {
        digits += SINGLE_DIGIT_WORDS[raw];
      }
    }

    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf('0') === 0) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function stripPossessiveSuffix(str) {
    return String(str || '').replace(/'s\b/gi, '').trim();
  }

  function parse(rawInput, existingCustomers) {
    if (typeof rawInput !== 'string') {
      return { type: 'unknown', name: null, amount: null, items: [], mismatch: null, raw: '' };
    }

    var trimmed = rawInput.trim();
    if (!trimmed) {
      return { type: 'unknown', name: null, amount: null, items: [], mismatch: null, raw: '' };
    }

    var asciiDigits = convertNativeDigits(trimmed);
    var cleanedForTokens = asciiDigits
      .replace(/[₹]/g, ' ₹ ')
      .replace(/(\d+),(\d+)/g, '$1$2')
      .replace(/[?!।"'()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    var tokens = cleanedForTokens.replace(/,/g, ' ').split(/\s+/).filter(Boolean);
    var lowerTokens = tokens.map(function (t) { return t.toLowerCase(); });
    var lowerText = cleanedForTokens.toLowerCase();

    var hasPhoneCmd = containsAnyToken(lowerTokens, PHONE_KEYWORDS);
    var hasReminderCmd = containsAnyToken(lowerTokens, REMINDER_KEYWORDS);
    var hasExportCsvCmd =
      containsAnyToken(lowerTokens, EXPORT_CSV_DIRECT_WORDS) ||
      (containsAnyToken(lowerTokens, DOWNLOAD_WORDS) && containsAnyToken(lowerTokens, SUMMARY_WORDS));

    if (hasExportCsvCmd) {
      return {
        type: 'export_csv',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    var hasMonthlyWord = containsAnyToken(lowerTokens, MONTHLY_QUERY_WORDS);
    if (
      hasMonthlyWord &&
      (containsAnyToken(lowerTokens, QUERY_KEYWORDS) ||
        lowerTokens.indexOf('overview') !== -1 ||
        lowerTokens.indexOf('summary') !== -1 ||
        lowerTokens.indexOf('profit') !== -1 ||
        lowerTokens.indexOf('trend') !== -1 ||
        lowerTokens.indexOf('सारांश') !== -1 ||
        lowerTokens.indexOf('अहवाल') !== -1 ||
        lowerTokens.indexOf('ಸಾರಾಂಶ') !== -1)
    ) {
      return {
        type: 'query_monthly',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    if (containsAnyToken(lowerTokens, TARGET_KEYWORDS)) {
      var targetAmt = parseAmount(cleanedForTokens);
      var looksLikeQuery =
        containsAnyToken(lowerTokens, QUERY_KEYWORDS) ||
        containsAnyPhrase(lowerText, QUERY_PHRASES);
      if (targetAmt !== null && targetAmt > 0 && !looksLikeQuery) {
        return {
          type: 'set_daily_target',
          name: null,
          amount: targetAmt,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }
      return {
        type: 'query_daily_target',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    var hasItemQuery =
      containsAnyPhrase(lowerText, ITEM_QUERY_PHRASES) ||
      lowerTokens.some(function (t) { return ITEM_QUERY_TOKENS.has(t); });

    var hasQuery =
      containsAnyToken(lowerTokens, QUERY_KEYWORDS) ||
      containsAnyPhrase(lowerText, QUERY_PHRASES);
    var hasPayment =
      containsAnyToken(lowerTokens, PAYMENT_KEYWORDS) ||
      containsAnyPhrase(lowerText, PAYMENT_PHRASES);
    var hasCredit =
      containsAnyToken(lowerTokens, CREDIT_KEYWORDS) ||
      containsAnyPhrase(lowerText, CREDIT_PHRASES);

    // -2. Set customer phone number command ("Sharma ji ka number 9876543210")
    if (hasPhoneCmd && !hasPayment && !hasCredit) {
      var phoneTokens = tokens
        .map(stripPossessiveSuffix)
        .filter(function (tok) {
          var low = tok.toLowerCase();
          return low !== 'set' && low !== 'save' && low !== 'add' && low !== 'update' && low !== 'put';
        });
      var phoneNameRes = extractNameBeforeMarkers(
        phoneTokens,
        [
          'ka', 'ke', 'ki', 'का', 'के', 'की', 'चा', 'ची', 'चे', 'यांचा', 'यांची', 'यांचे',
          'ಅವರ', 'ಅವರದು', 'phone', 'number', 'mobile', 'नंबर', 'नम्बर', 'फोन', 'फ़ोन',
          'मोबाइल', 'ನಂಬರ್', 'ಫೋನ್', 'ಮೊಬೈಲ್', 'ಸಂಖ್ಯೆ'
        ],
        existingCustomers
      );
      var phoneIdx = -1;
      for (var pIdx = 0; pIdx < lowerTokens.length; pIdx++) {
        if (PHONE_KEYWORDS.indexOf(lowerTokens[pIdx]) !== -1) {
          phoneIdx = pIdx;
          break;
        }
      }
      var digitSlice = phoneIdx !== -1 ? tokens.slice(phoneIdx + 1) : tokens;
      var extractedPhone = extractPhoneDigits(digitSlice);
      if (!extractedPhone && phoneIdx !== -1) {
        extractedPhone = extractPhoneDigits(tokens);
      }
      if (extractedPhone || phoneNameRes.name) {
        return {
          type: 'set_phone',
          name: phoneNameRes.name || null,
          phone: extractedPhone || '',
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }
    }

    // -1. Reminder commands ("Sabko reminder bhejo", "Sharma ji ko reminder bhejo", "Aaj kitno ko reminder bhejna hai?")
    if (hasReminderCmd) {
      var isCountQuery =
        containsAnyToken(lowerTokens, REMINDER_COUNT_WORDS) ||
        containsAnyPhrase(lowerText, REMINDER_COUNT_WORDS);

      if (isCountQuery) {
        return {
          type: 'reminder_count',
          name: null,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      var isAllReminder = lowerTokens.some(function (tok) {
        return REMINDER_ALL_WORDS.has(tok);
      }) || tokens.some(function (tok) {
        return REMINDER_ALL_WORDS.has(tok);
      });

      if (isAllReminder) {
        return {
          type: 'reminder_all',
          name: null,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      var remStopWords = new Set([
        'reminder', 'reminders', 'remind', 'send', 'bhejo', 'bhejna', 'bheje', 'please', 'karo', 'kardo',
        'ko', 'ka', 'ke', 'ki', 'to', 'for', 'aaj', 'today', 'ji', 'jee',
        'रिमाइंडर', 'रिमाईंडर', 'भेजो', 'भेजना', 'करो', 'को', 'का', 'के', 'की', 'आज', 'जी',
        'पाठवा', 'यांना', 'ला', 'अवರಿಗೆ', 'ಅವರಿಗೆ', 'ಅವರು', 'ರಿಮೈಂಡರ್', 'ಕಳುಹಿಸಿ', 'ಇಂದು'
      ]);

      var remNameRes = extractNameBeforeMarkers(
        tokens,
        ['ko', 'ka', 'ke', 'ki', 'को', 'का', 'के', 'की', 'यांना', 'ला', 'ಅವರಿಗೆ', 'ಅವರ'],
        existingCustomers
      );
      var remName = remNameRes.name;

      if (!remName) {
        for (var ri = 0; ri < tokens.length - 1; ri++) {
          if (lowerTokens[ri] === 'to') {
            var afterTo = tokens.slice(ri + 1).filter(function (w) {
              return !remStopWords.has(w.toLowerCase()) && !remStopWords.has(w);
            });
            if (afterTo.length > 0) {
              remName = resolveCustomerName(afterTo.join(' '), existingCustomers);
              break;
            }
          }
        }
      }

      if (!remName) {
        var remFallback = tokens.filter(function (w) {
          return !remStopWords.has(w.toLowerCase()) && !remStopWords.has(w);
        });
        if (remFallback.length > 0) {
          remName = resolveCustomerName(remFallback.join(' '), existingCustomers);
        }
      }

      if (remName) {
        return {
          type: 'reminder_customer',
          name: remName,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      return {
        type: 'reminder_all',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    // 0. Item queries: query_items (customer) or query_today_items (today)
    if (hasItemQuery && !hasPayment) {
      var itemQueryName = extractNameBeforeMarkers(
        tokens,
        ['ne', 'ka', 'ki', 'ke', 'ने', 'का', 'की', 'के', 'यांनी', 'चे', 'ची', 'चा', 'ಅವರು', 'ಅವರ'],
        existingCustomers
      ).name;

      if (!itemQueryName) {
        itemQueryName = extractEnglishName(tokens, existingCustomers);
      }

      var isTodayQuery =
        lowerTokens.indexOf('aaj') !== -1 ||
        lowerTokens.indexOf('today') !== -1 ||
        lowerTokens.indexOf('bika') !== -1 ||
        lowerTokens.indexOf('bike') !== -1 ||
        lowerTokens.indexOf('sold') !== -1 ||
        tokens.indexOf('आज') !== -1 ||
        tokens.indexOf('बिका') !== -1 ||
        tokens.indexOf('बिके') !== -1 ||
        tokens.indexOf('विकले') !== -1 ||
        tokens.indexOf('ಇಂದು') !== -1 ||
        tokens.indexOf('ಮಾರಾಟವಾಯಿತು') !== -1 ||
        tokens.indexOf('ಮಾರಾಟ') !== -1;

      if (isTodayQuery && !itemQueryName) {
        return {
          type: 'query_today_items',
          name: null,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      if (itemQueryName) {
        return {
          type: 'query_items',
          name: itemQueryName,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      return {
        type: 'query_today_items',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    var amount = parseAmount(cleanedForTokens);

    // 1. Balance queries: query_total or query_customer
    if (hasQuery && amount === null) {
      var qRes = extractNameBeforeMarkers(
        tokens,
        ['ka', 'ki', 'ke', 'का', 'की', 'के', 'चे', 'ची', 'चा', 'च्या', 'यांची', 'ಅವರ', 'ಅವರದು'],
        existingCustomers
      );
      var queryName = qRes.name || extractEnglishName(tokens, existingCustomers);

      if (queryName) {
        return {
          type: 'query_customer',
          name: queryName,
          amount: null,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }

      return {
        type: 'query_total',
        name: null,
        amount: null,
        items: [],
        mismatch: null,
        raw: trimmed
      };
    }

    // 2. Transactions (Payment wins over Credit if both appear)
    var txType = null;
    if (hasPayment) {
      txType = 'payment';
    } else if (hasCredit) {
      txType = 'credit';
    }

    if (txType) {
      var nameRes = extractNameBeforeMarkers(
        tokens,
        ['ne', 'ko', 'ने', 'को', 'यांनी', 'नी', 'ला', 'ಅವರು', 'ಅವರಿಗೆ'],
        existingCustomers
      );
      var txName = nameRes.name || extractEnglishName(tokens, existingCustomers);

      if (txType === 'credit') {
        var bodyText = cleanedForTokens;
        if (nameRes.markerIndex !== -1) {
          var markerWord = tokens[nameRes.markerIndex];
          if (hasNativeScript(markerWord)) {
            var idxMarker = cleanedForTokens.indexOf(markerWord);
            bodyText = idxMarker !== -1 ? cleanedForTokens.slice(idxMarker + markerWord.length).trim() : cleanedForTokens;
          } else {
            var markerRegex = new RegExp('^.*?\\b' + markerWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
            bodyText = cleanedForTokens.replace(markerRegex, '').trim();
          }
        } else if (txName) {
          bodyText = bodyText
            .replace(/^.*?\b(?:took|borrowed|bought)\b\s*/i, '')
            .replace(new RegExp('\\bto\\s+' + txName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'), '')
            .trim();
        }

        var itemResult = parseCreditItems(bodyText);
        if (itemResult.items.length > 0) {
          var knownSum = 0;
          var hasMissing = false;
          for (var m = 0; m < itemResult.items.length; m++) {
            if (itemResult.items[m].price === null) {
              hasMissing = true;
            } else {
              knownSum += itemResult.items[m].price;
            }
          }
          knownSum = Math.round(knownSum * 100) / 100;

          var mismatch = null;
          if (!hasMissing && itemResult.spokenTotal !== null && itemResult.spokenTotal !== knownSum) {
            mismatch = {
              spokenTotal: itemResult.spokenTotal,
              itemsTotal: knownSum
            };
          }

          return {
            type: 'credit',
            name: txName || null,
            amount: knownSum > 0 ? knownSum : null,
            items: itemResult.items,
            mismatch: mismatch,
            raw: trimmed
          };
        }
      }

      if (amount !== null && amount > 0) {
        return {
          type: txType,
          name: txName || null,
          amount: amount,
          items: [],
          mismatch: null,
          raw: trimmed
        };
      }
    }

    return {
      type: 'unknown',
      name: null,
      amount: null,
      items: [],
      mismatch: null,
      raw: trimmed
    };
  }

  var AwaazParser = {
    parse: parse,
    parseAmount: parseAmount,
    parseItemSegment: parseItemSegment,
    transliterateNative: transliterateNative,
    resolveCustomerName: resolveCustomerName,
    convertNativeDigits: convertNativeDigits
  };

  root.AwaazParser = AwaazParser;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AwaazParser;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

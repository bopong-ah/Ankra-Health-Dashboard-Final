export interface LabDescription {
  name: string;
  description: string;
  importance: string;
  whatItMeans: {
    normal: string;
    high: string;
    low: string;
  };
  tips: string[];
}

export const LAB_DESCRIPTIONS: Record<string, LabDescription> = {
  // Lipid Panel
  totalCholesterol: {
    name: 'Total Cholesterol',
    description: 'A waxy substance found in your blood that your body needs to build healthy cells.',
    importance: 'High cholesterol can increase your risk of heart disease and stroke by causing plaque buildup in arteries.',
    whatItMeans: {
      normal: 'Your cholesterol levels are within a healthy range, supporting good cardiovascular health.',
      high: 'Elevated levels may increase your risk of heart disease. Consider dietary changes and exercise.',
      low: 'Very low levels are rare but may indicate malnutrition or other health conditions.'
    },
    tips: [
      'Eat foods rich in omega-3 fatty acids like salmon and walnuts',
      'Choose whole grains over refined carbohydrates',
      'Exercise regularly - aim for 150 minutes per week',
      'Limit saturated and trans fats in your diet'
    ]
  },
  
  hdl: {
    name: 'HDL Cholesterol (Good Cholesterol)',
    description: 'High-density lipoprotein that helps remove other forms of cholesterol from your bloodstream.',
    importance: 'HDL cholesterol acts like a cleanup crew, carrying cholesterol away from arteries to your liver for disposal.',
    whatItMeans: {
      normal: 'Good levels of HDL help protect against heart disease by removing excess cholesterol.',
      high: 'Excellent! Higher HDL levels provide better protection against heart disease.',
      low: 'Low HDL increases heart disease risk. Focus on increasing this "good" cholesterol.'
    },
    tips: [
      'Exercise regularly to boost HDL levels',
      'Include healthy fats like olive oil and avocados',
      'Quit smoking if you smoke - it lowers HDL',
      'Maintain a healthy weight'
    ]
  },

  ldl: {
    name: 'LDL Cholesterol (Bad Cholesterol)',
    description: 'Low-density lipoprotein that can build up in artery walls, forming plaque.',
    importance: 'LDL cholesterol is called "bad" because it contributes to plaque buildup that can block arteries.',
    whatItMeans: {
      normal: 'Your LDL levels are in a healthy range, reducing cardiovascular risk.',
      high: 'Elevated LDL increases risk of heart attack and stroke. Lifestyle changes are recommended.',
      low: 'Very low LDL is generally good for heart health.'
    },
    tips: [
      'Reduce saturated fat intake (red meat, full-fat dairy)',
      'Increase soluble fiber (oats, beans, apples)',
      'Choose lean proteins like fish and poultry',
      'Consider plant-based meals several times per week'
    ]
  },

  triglycerides: {
    name: 'Triglycerides',
    description: 'A type of fat found in your blood that your body uses for energy.',
    importance: 'High triglycerides can contribute to hardening of arteries and increase heart disease risk.',
    whatItMeans: {
      normal: 'Normal triglyceride levels support good cardiovascular and metabolic health.',
      high: 'Elevated levels may indicate increased risk of heart disease and metabolic syndrome.',
      low: 'Low triglycerides are generally not concerning and may indicate good metabolic health.'
    },
    tips: [
      'Limit sugar and refined carbohydrates',
      'Reduce alcohol consumption',
      'Eat more omega-3 rich fish',
      'Maintain a healthy weight through diet and exercise'
    ]
  },

  // CBC Panel
  wbc: {
    name: 'White Blood Cells (WBC)',
    description: 'Cells that fight infection and are part of your immune system.',
    importance: 'WBC count indicates how well your immune system is functioning and can detect infections or immune disorders.',
    whatItMeans: {
      normal: 'Your immune system appears to be functioning normally.',
      high: 'May indicate infection, inflammation, or immune system activation.',
      low: 'Could suggest weakened immune system or bone marrow problems.'
    },
    tips: [
      'Get adequate sleep (7-9 hours nightly)',
      'Eat immune-supporting foods like citrus fruits and leafy greens',
      'Manage stress through relaxation techniques',
      'Stay up to date with vaccinations'
    ]
  },

  rbc: {
    name: 'Red Blood Cells (RBC)',
    description: 'Cells that carry oxygen from your lungs to the rest of your body.',
    importance: 'RBC count affects your body\'s ability to deliver oxygen to tissues and organs.',
    whatItMeans: {
      normal: 'Your blood is effectively carrying oxygen throughout your body.',
      high: 'May indicate dehydration, lung disease, or blood disorders.',
      low: 'Could suggest anemia, blood loss, or nutritional deficiencies.'
    },
    tips: [
      'Eat iron-rich foods like spinach, red meat, and beans',
      'Include vitamin C to help iron absorption',
      'Stay well-hydrated',
      'Consider B12 and folate-rich foods'
    ]
  },

  hemoglobin: {
    name: 'Hemoglobin',
    description: 'The protein in red blood cells that carries oxygen throughout your body.',
    importance: 'Hemoglobin levels directly affect your energy levels and oxygen delivery to organs.',
    whatItMeans: {
      normal: 'Your blood can effectively transport oxygen, supporting good energy levels.',
      high: 'May indicate dehydration, smoking, or living at high altitude.',
      low: 'Suggests anemia, which can cause fatigue, weakness, and shortness of breath.'
    },
    tips: [
      'Eat iron-rich foods regularly',
      'Combine iron sources with vitamin C',
      'Avoid drinking tea or coffee with iron-rich meals',
      'Consider cooking in cast iron cookware'
    ]
  },

  // Thyroid Panel
  tsh: {
    name: 'Thyroid Stimulating Hormone (TSH)',
    description: 'A hormone that regulates your thyroid gland, which controls metabolism.',
    importance: 'TSH levels indicate how well your thyroid is functioning, affecting energy, weight, and mood.',
    whatItMeans: {
      normal: 'Your thyroid is functioning normally, supporting healthy metabolism.',
      high: 'May indicate an underactive thyroid (hypothyroidism), causing fatigue and weight gain.',
      low: 'Could suggest an overactive thyroid (hyperthyroidism), causing rapid heartbeat and weight loss.'
    },
    tips: [
      'Ensure adequate iodine intake through iodized salt or seafood',
      'Include selenium-rich foods like Brazil nuts',
      'Manage stress levels',
      'Get regular check-ups if you have thyroid issues'
    ]
  },

  // Other Important Labs
  vitaminD: {
    name: 'Vitamin D (25-OH)',
    description: 'A hormone that helps your body absorb calcium and supports immune function.',
    importance: 'Vitamin D is crucial for bone health, immune function, and may affect mood and energy.',
    whatItMeans: {
      normal: 'Adequate vitamin D supports bone health and immune function.',
      high: 'Very high levels are rare but can cause calcium buildup in organs.',
      low: 'Deficiency can lead to bone problems, fatigue, and increased infection risk.'
    },
    tips: [
      'Get 10-15 minutes of sunlight exposure daily',
      'Eat vitamin D-rich foods like fatty fish and fortified milk',
      'Consider vitamin D supplements, especially in winter',
      'Maintain healthy weight as vitamin D is fat-soluble'
    ]
  },

  hemoglobinA1c: {
    name: 'Hemoglobin A1c',
    description: 'Shows your average blood sugar levels over the past 2-3 months.',
    importance: 'A1c is the gold standard for monitoring diabetes risk and blood sugar control over time.',
    whatItMeans: {
      normal: 'Your blood sugar has been well-controlled, reducing diabetes risk.',
      high: 'Indicates poor blood sugar control and increased risk of diabetes complications.',
      low: 'Very low levels are rare but may indicate hypoglycemia risk.'
    },
    tips: [
      'Choose complex carbohydrates over simple sugars',
      'Exercise regularly to improve insulin sensitivity',
      'Maintain a healthy weight',
      'Monitor portion sizes, especially of carbohydrate-rich foods'
    ]
  },

  glucose: {
    name: 'Glucose (Blood Sugar)',
    description: 'The main type of sugar in your blood and your body\'s main source of energy.',
    importance: 'Blood glucose levels indicate how well your body processes sugar and can detect diabetes.',
    whatItMeans: {
      normal: 'Your body is effectively managing blood sugar levels.',
      high: 'May indicate diabetes or prediabetes, requiring dietary and lifestyle changes.',
      low: 'Could suggest hypoglycemia, which can cause dizziness and confusion.'
    },
    tips: [
      'Eat balanced meals with protein, healthy fats, and complex carbs',
      'Avoid sugary drinks and processed foods',
      'Exercise regularly to improve glucose metabolism',
      'Don\'t skip meals to maintain steady blood sugar'
    ]
  },

  crp: {
    name: 'C-Reactive Protein (CRP)',
    description: 'A protein that increases when there\'s inflammation in your body.',
    importance: 'CRP is a marker of inflammation, which is linked to heart disease and other chronic conditions.',
    whatItMeans: {
      normal: 'Low inflammation levels, indicating good overall health.',
      high: 'Elevated inflammation may increase risk of heart disease and other chronic conditions.',
      low: 'Very low CRP is ideal and indicates minimal inflammation.'
    },
    tips: [
      'Eat anti-inflammatory foods like berries, fatty fish, and leafy greens',
      'Exercise regularly but avoid overtraining',
      'Get adequate sleep to reduce inflammation',
      'Manage stress through meditation or yoga'
    ]
  },

  // Additional CBC markers
  hematocrit: {
    name: 'Hematocrit',
    description: 'The percentage of your blood that is made up of red blood cells.',
    importance: 'Hematocrit levels help diagnose anemia, dehydration, and blood disorders.',
    whatItMeans: {
      normal: 'Your blood has a healthy concentration of red blood cells.',
      high: 'May indicate dehydration, lung disease, or living at high altitude.',
      low: 'Could suggest anemia, blood loss, or overhydration.'
    },
    tips: [
      'Stay properly hydrated with 8-10 glasses of water daily',
      'Eat iron-rich foods if levels are low',
      'Avoid excessive alcohol consumption',
      'Get regular exercise to support healthy blood production'
    ]
  },

  plateletCount: {
    name: 'Platelet Count',
    description: 'Small blood cells that help your blood clot when you have an injury.',
    importance: 'Platelet count affects your blood\'s ability to clot and stop bleeding.',
    whatItMeans: {
      normal: 'Your blood can clot normally to prevent excessive bleeding.',
      high: 'May increase risk of blood clots or indicate certain medical conditions.',
      low: 'Could lead to easy bruising, bleeding, or difficulty clotting.'
    },
    tips: [
      'Eat foods rich in vitamin K like leafy greens',
      'Include folate-rich foods like beans and citrus fruits',
      'Avoid excessive alcohol which can lower platelet count',
      'Consult your doctor if you notice unusual bruising'
    ]
  },

  // Thyroid markers
  t4Total: {
    name: 'T4 (Total Thyroxine)',
    description: 'A hormone produced by your thyroid gland that regulates metabolism.',
    importance: 'T4 levels help diagnose thyroid disorders that affect energy, weight, and mood.',
    whatItMeans: {
      normal: 'Your thyroid is producing adequate amounts of this important hormone.',
      high: 'May indicate hyperthyroidism, causing rapid heartbeat and weight loss.',
      low: 'Could suggest hypothyroidism, leading to fatigue and weight gain.'
    },
    tips: [
      'Ensure adequate iodine intake through seafood or iodized salt',
      'Include selenium-rich foods like Brazil nuts',
      'Manage stress levels as it affects thyroid function',
      'Avoid excessive soy products if you have thyroid issues'
    ]
  },

  // Lipid panel additions
  cholHdlRatio: {
    name: 'Cholesterol/HDL Ratio',
    description: 'The ratio of total cholesterol to HDL (good) cholesterol.',
    importance: 'This ratio is a strong predictor of heart disease risk - lower ratios are better.',
    whatItMeans: {
      normal: 'Your ratio indicates a lower risk of cardiovascular disease.',
      high: 'Elevated ratio suggests increased heart disease risk.',
      low: 'Excellent ratio indicating very low cardiovascular risk.'
    },
    tips: [
      'Focus on raising HDL through exercise and healthy fats',
      'Reduce total cholesterol with fiber-rich foods',
      'Include omega-3 fatty acids from fish and nuts',
      'Maintain a healthy weight through diet and exercise'
    ]
  },

  nonHdlCholesterol: {
    name: 'Non-HDL Cholesterol',
    description: 'All cholesterol that is not HDL - includes LDL and other atherogenic particles.',
    importance: 'Non-HDL cholesterol may be a better predictor of heart disease than LDL alone.',
    whatItMeans: {
      normal: 'Your levels of potentially harmful cholesterol are in a healthy range.',
      high: 'Elevated levels increase risk of plaque buildup in arteries.',
      low: 'Very low levels are generally beneficial for heart health.'
    },
    tips: [
      'Reduce saturated fat intake from red meat and dairy',
      'Increase soluble fiber from oats, beans, and fruits',
      'Choose plant-based proteins several times per week',
      'Exercise regularly to improve cholesterol metabolism'
    ]
  },

  homocysteine: {
    name: 'Homocysteine',
    description: 'An amino acid that, when elevated, may increase cardiovascular disease risk.',
    importance: 'High homocysteine levels are associated with increased risk of heart disease and stroke.',
    whatItMeans: {
      normal: 'Your homocysteine levels are not contributing to cardiovascular risk.',
      high: 'Elevated levels may increase risk of heart disease and blood clots.',
      low: 'Low levels are generally beneficial for cardiovascular health.'
    },
    tips: [
      'Ensure adequate B-vitamin intake (B6, B12, folate)',
      'Eat leafy greens, legumes, and fortified cereals',
      'Consider B-complex supplements if deficient',
      'Limit alcohol consumption which can raise homocysteine'
    ]
  },

  insulin: {
    name: 'Insulin',
    description: 'A hormone that helps your cells use glucose for energy.',
    importance: 'Insulin levels help assess diabetes risk and metabolic health.',
    whatItMeans: {
      normal: 'Your body is effectively managing blood sugar with appropriate insulin levels.',
      high: 'May indicate insulin resistance, increasing diabetes and heart disease risk.',
      low: 'Could suggest inadequate insulin production or very good insulin sensitivity.'
    },
    tips: [
      'Choose complex carbohydrates over simple sugars',
      'Exercise regularly to improve insulin sensitivity',
      'Maintain a healthy weight',
      'Include protein and healthy fats with meals to stabilize blood sugar'
    ]
  }
};
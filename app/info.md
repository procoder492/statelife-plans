
Schema of Plans

# Plans
id             
code        
name    
active 
timeline

# Plan_variants
id      
plans_id 
code 
display_name
term_years
active
timeline

So:

Endowment (03)
    │
    ├── 03/20 → 20 years
    ├── 03/15 → 15 years
    └── 03/10 → 10 years

User doesn't type:
Term = 15

They select:
03 / 15

and the backend knows:
plan = 03
term = 15

# rate_tables
id
plan_variant_id
version
effective_from
effective_to
status
source_reference
created_at

Example:
03/20
   └── version 1
       effective 2026-01-01

Later:
03/20
   ├── version 1 → old rates
   └── version 2 → new rates

Never overwrite old rates.
This matters because your generated quotation must remain reproducible

# rate_entries
id
rate_table_id
age
rate_value
created_at


# riders
id
code
name
description
active
Initial data:

AIB → Accidental Indemnity Benefit
ADB → Accidental Death Benefit
FIB → Family Income Benefit

# plan_variant_riders
This tells us which rider is available for which plan.

id
plan_variant_id
rider_id
required
active

For example:

03/20
 ├── AIB ✓
 ├── ADB ✓
 └── FIB ✓

# rider_rate_tables

This is where your FIB 10% / 20Y and ADB/AIB rates belong.
ey 
id
rider_id
plan_variant_id
version
effective_from
effective_to
status
source_reference
created_at

# rider_rate_entries
├── id
├── rider_rate_table_id
├── age
├── rate_value
└── created_at





[
  {
    "AGE": 20,
    "03/20": 47.73,
    "03/15": 64.44,
    "03/10": 99.04,
    "19/20": 52.35,
    "81/20": 106.03,
    "PLATI NUM 91": 279.48,
    "FIB 10% 20Y": 3.07,
    "FIB 10% 10Y": 2.46,
    "FIB 10% 15Y": 2.71
    
  },
  {
    "AGE": 21,
    "03/20": 47.77,
    "03/15": 64.47,
    "03/10": 99.07,
    "19/20": 52.59,
    "81/20": 106.07,
    "PLATI NUM 91": 279.81,
    "FIB 10% 20Y": 3.15,
    "FIB 10% 10Y": 2.49,
    "FIB 10% 15Y": 2.76
  },
  {
    "AGE": 22,
    "03/20": 47.82,
    "03/15": 64.51,
    "03/10": 99.10,
    "19/20": 52.84,
    "81/20": 108.14,
    "PLATI NUM 91": 279.55,
    "FIB 10% 20Y": 3.24,
    "FIB 10% 10Y": 2.53,
    "FIB 10% 15Y": 2.82
  },
  {
    "AGE": 23,
    "03/20": 47.87,
    "03/15": 64.59,
    "03/10": 99.13,
    "19/20": 53.13,
    "81/20": 106.20,
    "PLATI NUM 91": 279.58,
    "FIB 10% 20Y": 3.33
    "FIB 10% 10Y": 2.56,
  },
  {
    "AGE": 24,
    "03/20": 47.93,
    "03/15": 64.59,
    "03/10": 99.16,
    "19/20": 53.14,
    "81/20": 106.28,
    "PLATI NUM 91": 279.61,
    "FIB 10% 20Y": 3.44,
    "FIB 10% 10Y": 2.60,

  },
  {
    "AGE": 25,
    "03/20": 48.05,
    "03/15": 64.63,
    "03/10": 99.20,
    "19/20": 56.69,
    "81/20": 106.45,
    "PLATI NUM 91": 279.87,
    "FIB 10% 20Y": 3.56
  },
  {
    "AGE": 26,
    "03/20": 48.05,
    "03/15": 64.95,
    "03/10": 99.24,
    "19/20": 54.16,
    "81/20": 106.41,
    "PLATI NUM 91": 279.99,
    "FIB 10% 20Y": 3.69
      },
  {
    "AGE": 27,
    "03/20": 48.13,
    "03/15": 64.74,
    "03/10": 99.28,
    "19/20": 54.63,
    "81/20": 106.51,
    "PLATI NUM 91": 279.75,
    "FIB 10% 20Y": 3.83
  },
  {
    "AGE": 28,
    "03/20": 48.22,
    "03/15": 64.80,
    "03/10": 99.32,
    "19/20": 55.13,
    "81/20": 106.62,
    "PLATI NUM 91": 279.79,
    "FIB 10% 20Y": 3.99
  },
  {
    "AGE": 29,
    "03/20": 48.31,
    "03/15": 64.87,
    "03/10": 99.37,
    "19/20": 55.69,
    "81/20": 106.72,
    "PLATI NUM 91": 279.84,
    "FIB 10% 20Y": 4.17
  },
  {
    "AGE": 30,
    "03/20": 48.42,
    "03/15": 64.95,
    "03/10": 99.43,
    "19/20": 56.32,
    "81/20": 106.89,
    "PLATI NUM 91": 279.91,
    "FIB 10% 20Y": 4.37
  },
  {
    "AGE": 31,
    "03/20": 48.54,
    "03/15": 64.93,
    "03/10": 99.56,
    "19/20": 57.03,
    "81/20": 106.89,
    "PLATI NUM 91": 279.85,
    "FIB 10% 20Y": 4.60
  },
  {
    "AGE": 32,
    "03/20": 48.57,
    "03/15": 65.13,
    "03/10": 99.64,
    "19/20": 57.83,
    "81/20": 107.13,
    "PLATI NUM 91": 288.16,
    "FIB 10% 20Y": 4.86
  },
  {
    "AGE": 33,
    "03/20": 48.63,
    "03/15": 65.24,
    "03/10": 99.64,
    "19/20": 58.77,
    "81/20": 107.32,
    "PLATI NUM 91": 280.14,
    "FIB 10% 20Y": 5.15
  },
  {
    "AGE": 34,
    "03/20": 49.00,
    "03/15": 65.56,
    "03/10": 99.72,
    "19/20": 59.81,
    "81/20": 107.50,
    "PLATI NUM 91": 280.33,
    "FIB 10% 20Y": 5.48
  },
  {
    "AGE": 35,
    "03/20": 49.30,
    "03/15": 65.68,
    "03/10": 99.92,
    "19/20": 60.99,
    "81/20": 107.73,
    "PLATI NUM 91": 280.33,
    "FIB 10% 20Y": 5.86
  },
  {
    "AGE": 36,
    "03/20": 49.43,
    "03/15": 65.68,
    "03/10": 99.93,
    "19/20": 62.33,
    "81/20": 107.99,
    "PLATI NUM 91": 280.44,
    "FIB 10% 20Y": 6.29
  },
  {
    "AGE": 37,
    "03/20": 50.32,
    "03/15": 65.84,
    "03/10": 100.06,
    "19/20": 63.82,
    "81/20": 108.28,
    "PLATI NUM 91": 280.59,
    "FIB 10% 20Y": 6.78
  },
  {
    "AGE": 38,
    "03/20": 49.99,
    "03/15": 66.64,
    "03/10": 100.20,
    "19/20": 65.90,
    "81/20": 108.81,
    "PLATI NUM 91": 280.78,
    "FIB 10% 20Y": 7.34
  },
  {
    "AGE": 39,
    "03/20": 50.32,
    "03/15": 66.38,
    "03/10": 100.36,
    "19/20": 67.37,
    "81/20": 108.97,
    "PLATI NUM 91": 280.89,
    "FIB 10% 20Y": 7.98
  },
  {
    "AGE": 40,
    "03/20": 50.71,
    "03/15": 66.64,
    "03/10": 100.65,
    "19/20": 69.44,
    "81/20": 109.41,
    "PLATI NUM 91": 281.10,
    "FIB 10% 20Y": 8.70
  },
  {
    "AGE": 41,
    "03/20": 51.14,
    "03/15": 66.85,
    "03/10": 100.76,
    "19/20": 71.72,
    "81/20": 108.87,
    "PLATI NUM 91": 281.31,
    "FIB 10% 20Y": 9.52
  },
  {
    "AGE": 42,
    "03/20": 51.63,
    "03/15": 67.21,
    "03/10": 101.80,
    "19/20": 74.28,
    "81/20": 110.41,
    "PLATI NUM 91": 281.58,
    "FIB 10% 20Y": 10.45
  },
  {
    "AGE": 43,
    "03/20": 51.63,
    "03/15": 67.21,
    "03/10": 101.80,
    "19/20": 74.28,
    "81/20": 110.41,
    "PLATI NUM 91": 281.58,
    "FIB 10% 20Y": 11.49
  },
  {
    "AGE": 44,
    "03/20": 52.17,
    "03/15": 67.01,
    "03/10": 101.28,
    "19/20": 79.98,
    "81/20": 111.66,
    "PLATI NUM 91": 282.20,
    "FIB 10% 20Y": 12.65
  },
  {
    "AGE": 45,
    "03/20": 53.79,
    "03/15": 68.07,
    "03/10": 101.97,
    "19/20": 79.98,
    "81/20": 112.33,
    "PLATI NUM 91": 283.35,
    "FIB 10% 20Y": 13.95
  },
  {
    "AGE": 46,
    "03/20": 54.47,
    "03/15": 69.18,
    "03/10": 102.40,
    "19/20": 88.31,
    "81/20": 112.33,
    "PLATI NUM 91": 283.01,
    
  },
  {
    "AGE": 47,
    "03/20": 55.07,
    "03/15": 69.34,
    "03/10": 102.80,
    "19/20": 80.87,
    "81/20": 113.20,
    "PLATI NUM 91": 284.62,
    
  },
  {
    "AGE": 48,
    "03/20": 58.00,
    "03/15": 70.58,
    "03/10": 103.44,
    "19/20": 94.85,
    "81/20": 115.10,
    "PLATI NUM 91": 284.72,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 49,
    "03/20": 57.02,
    "03/15": 70.41,
    "03/10": 104.07,
    "19/20": 99.37,
    "81/20": 116.19,
    "PLATI NUM 91": 285.44,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 50,
    "03/20": 58.13,
    "03/15": 72.32,
    "03/10": 104.77,
    "19/20": null,
    "81/20": 117.37,
    "PLATI NUM 91": 288.54,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 51,
    "03/20": 58.33,
    "03/15": 73.32,
    "03/10": 106.57,
    "19/20": null,
    "81/20": 118.68,
    "PLATI NUM 91": 288.28,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 52,
    "03/20": 60.66,
    "03/15": 78.41,
    "03/10": 105.44,
    "19/20": null,
    "81/20": 120.07,
    "PLATI NUM 91": 287.18,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 53,
    "03/20": 62.09,
    "03/15": 75.59,
    "03/10": 107.39,
    "19/20": null,
    "81/20": 121.59,
    "PLATI NUM 91": 288.16,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 54,
    "03/20": 63.62,
    "03/15": 75.59,
    "03/10": 108.43,
    "19/20": null,
    "81/20": 123.19,
    "PLATI NUM 91": 288.87,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 55,
    "03/20": 65.27,
    "03/15": 78.23,
    "03/10": 109.54,
    "19/20": null,
    "81/20": 124.90,
    "PLATI NUM 91": 209.43,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 56,
    "03/20": null,
    "03/15": 78.69,
    "03/10": 110.72,
    "19/20": null,
    "81/20": null,
    "PLATI NUM 91": 291.67,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 57,
    "03/20": null,
    "03/15": 81.25,
    "03/10": 111.33,
    "19/20": null,
    "81/20": null,
    "PLATI NUM 91": 292.98,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 58,
    "03/20": null,
    "03/15": null,
    "03/10": 113.32,
    "19/20": null,
    "81/20": null,
    "PLATI NUM 91": 294.37,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 59,
    "03/20": null,
    "03/15": null,
    "03/10": 114.74,
    "19/20": null,
    "81/20": null,
    "PLATI NUM 91": 294.37,
    "FIB 10% 20Y": null
  },
  {
    "AGE": 60,
    "03/20": null,
    "03/15": null,
    "03/10": 114.25,
    "19/20": null,
    "81/20": null,
    "PLATI NUM 91": 297.32,
    "FIB 10% 20Y": null
  }
]


/// Helper Function
  const recalculate = (obj) => {
    if (!obj) return null;
    const Annualpremium = Math.round(
      Number(obj?.investmentAmount || 0) +
      Number(obj?.adb || 0) +
      Number(obj?.aib || 0) +
      Number(obj?.FIB || 0),
    );

const HLYpremium = obj.isManualHLY
    ? obj.HLYpremium
    : Math.round(Annualpremium * 0.52);
    const Savingpermonth = Math.round(Annualpremium / 12);
    const Perdaysaving = Math.round(Savingpermonth / 30);
    return {
      ...obj,
      Annualpremium,
      HLYpremium,
      Savingpermonth,
      Perdaysaving,
    };
  };
  // Core Login
  const calculatePremuium = (formData) => {
    const { name, age, childName, childAge, term, sumInsured } = formData;
    const rateData = rateList.find((item) => item.age === age);

    let rate = rateData?.[`rate_${formData?.term}`] || 0;
    let fib = rateData?.[`fib_${formData?.term}_yr`] || 0;

    // Subtract 0.5 if sumInsured is 3 Lacs or more
    if (sumInsured >= 300000) {
      rate = rate - 0.5;
    }

    const baseRatio =( sumInsured / 1000);
    const investmentAmount = Math.round((rate * baseRatio) + 100);
    const adb = Math.round(baseRatio * 1.25);
    const FIB = Math.round(baseRatio * fib);
    const aib = Math.round(baseRatio * 4);


















    jsonb_pretty
"{
    ""rls"": [
        {
            ""table"": ""rate_tables"",
            ""enabled"": true
        },
        {
            ""table"": ""plan_variants"",
            ""enabled"": true
        },
        {
            ""table"": ""plans"",
            ""enabled"": true
        },
        {
            ""table"": ""rider_rate_tables"",
            ""enabled"": true
        },
        {
            ""table"": ""rider_rate_entries"",
            ""enabled"": true
        },
        {
            ""table"": ""rate_entries"",
            ""enabled"": true
        },
        {
            ""table"": ""riders"",
            ""enabled"": true
        },
        {
            ""table"": ""plan_variant_riders"",
            ""enabled"": true
        }
    ],
    ""tables"": [
        {
            ""table"": ""plan_variant_riders"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""plan_variant_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""rider_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""required"",
                    ""type"": ""boolean"",
                    ""default"": ""false"",
                    ""nullable"": false
                },
                {
                    ""name"": ""active"",
                    ""type"": ""boolean"",
                    ""default"": ""true"",
                    ""nullable"": false
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""plan_variants"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""plans_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""code"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""display_name"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""term_years"",
                    ""type"": ""integer"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""active"",
                    ""type"": ""boolean"",
                    ""default"": ""true"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""plans"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""code"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""name"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""active"",
                    ""type"": ""boolean"",
                    ""default"": ""true"",
                    ""nullable"": false
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""updated_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""slug"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""rate_entries"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""rate_table_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""age"",
                    ""type"": ""integer"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""rate_value"",
                    ""type"": ""numeric"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""rate_tables"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""plan_variant_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""version"",
                    ""type"": ""integer"",
                    ""default"": ""1"",
                    ""nullable"": false
                },
                {
                    ""name"": ""effective_from"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""effective_to"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""status"",
                    ""type"": ""text"",
                    ""default"": ""'active'::text"",
                    ""nullable"": false
                },
                {
                    ""name"": ""source_reference"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""rider_rate_entries"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""rider_rate_table_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""age"",
                    ""type"": ""integer"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""rate_value"",
                    ""type"": ""numeric"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""rider_rate_tables"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""rider_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""plan_variant_id"",
                    ""type"": ""uuid"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""version"",
                    ""type"": ""integer"",
                    ""default"": ""1"",
                    ""nullable"": false
                },
                {
                    ""name"": ""effective_from"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""effective_to"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""status"",
                    ""type"": ""text"",
                    ""default"": ""'active'::text"",
                    ""nullable"": false
                },
                {
                    ""name"": ""source_reference"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        },
        {
            ""table"": ""riders"",
            ""columns"": [
                {
                    ""name"": ""id"",
                    ""type"": ""uuid"",
                    ""default"": ""gen_random_uuid()"",
                    ""nullable"": false
                },
                {
                    ""name"": ""code"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""name"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": false
                },
                {
                    ""name"": ""description"",
                    ""type"": ""text"",
                    ""default"": null,
                    ""nullable"": true
                },
                {
                    ""name"": ""active"",
                    ""type"": ""boolean"",
                    ""default"": ""true"",
                    ""nullable"": false
                },
                {
                    ""name"": ""created_at"",
                    ""type"": ""timestamp with time zone"",
                    ""default"": ""now()"",
                    ""nullable"": false
                }
            ]
        }
    ],
    ""indexes"": [
        {
            ""index"": ""rate_tables_pkey"",
            ""table"": ""rate_tables"",
            ""definition"": ""CREATE UNIQUE INDEX rate_tables_pkey ON public.rate_tables USING btree (id)""
        },
        {
            ""index"": ""plan_variants_pkey"",
            ""table"": ""plan_variants"",
            ""definition"": ""CREATE UNIQUE INDEX plan_variants_pkey ON public.plan_variants USING btree (id)""
        },
        {
            ""index"": ""plan_variants_plans_id_code_key"",
            ""table"": ""plan_variants"",
            ""definition"": ""CREATE UNIQUE INDEX plan_variants_plans_id_code_key ON public.plan_variants USING btree (plans_id, code)""
        },
        {
            ""index"": ""plans_pkey"",
            ""table"": ""plans"",
            ""definition"": ""CREATE UNIQUE INDEX plans_pkey ON public.plans USING btree (id)""
        },
        {
            ""index"": ""plans_code_key"",
            ""table"": ""plans"",
            ""definition"": ""CREATE UNIQUE INDEX plans_code_key ON public.plans USING btree (code)""
        },
        {
            ""index"": ""plans_code_unique"",
            ""table"": ""plans"",
            ""definition"": ""CREATE UNIQUE INDEX plans_code_unique ON public.plans USING btree (code)""
        },
        {
            ""index"": ""plans_slug_unique"",
            ""table"": ""plans"",
            ""definition"": ""CREATE UNIQUE INDEX plans_slug_unique ON public.plans USING btree (slug)""
        },
        {
            ""index"": ""rider_rate_tables_pkey"",
            ""table"": ""rider_rate_tables"",
            ""definition"": ""CREATE UNIQUE INDEX rider_rate_tables_pkey ON public.rider_rate_tables USING btree (id)""
        },
        {
            ""index"": ""rider_rate_entries_pkey"",
            ""table"": ""rider_rate_entries"",
            ""definition"": ""CREATE UNIQUE INDEX rider_rate_entries_pkey ON public.rider_rate_entries USING btree (id)""
        },
        {
            ""index"": ""rider_rate_entries_rider_rate_table_id_age_key"",
            ""table"": ""rider_rate_entries"",
            ""definition"": ""CREATE UNIQUE INDEX rider_rate_entries_rider_rate_table_id_age_key ON public.rider_rate_entries USING btree (rider_rate_table_id, age)""
        },
        {
            ""index"": ""rate_entries_pkey"",
            ""table"": ""rate_entries"",
            ""definition"": ""CREATE UNIQUE INDEX rate_entries_pkey ON public.rate_entries USING btree (id)""
        },
        {
            ""index"": ""rate_entries_rate_table_id_age_key"",
            ""table"": ""rate_entries"",
            ""definition"": ""CREATE UNIQUE INDEX rate_entries_rate_table_id_age_key ON public.rate_entries USING btree (rate_table_id, age)""
        },
        {
            ""index"": ""riders_pkey"",
            ""table"": ""riders"",
            ""definition"": ""CREATE UNIQUE INDEX riders_pkey ON public.riders USING btree (id)""
        },
        {
            ""index"": ""riders_code_key"",
            ""table"": ""riders"",
            ""definition"": ""CREATE UNIQUE INDEX riders_code_key ON public.riders USING btree (code)""
        },
        {
            ""index"": ""plan_variant_riders_pkey"",
            ""table"": ""plan_variant_riders"",
            ""definition"": ""CREATE UNIQUE INDEX plan_variant_riders_pkey ON public.plan_variant_riders USING btree (id)""
        },
        {
            ""index"": ""plan_variant_riders_plan_variant_id_rider_id_key"",
            ""table"": ""plan_variant_riders"",
            ""definition"": ""CREATE UNIQUE INDEX plan_variant_riders_plan_variant_id_rider_id_key ON public.plan_variant_riders USING btree (plan_variant_id, rider_id)""
        }
    ],
    ""policies"": [
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""rate_tables"",
            ""using"": ""(status = 'active'::text)"",
            ""policy"": ""Public can read active rate tables"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""plan_variants"",
            ""using"": ""(active = true)"",
            ""policy"": ""Public can read active plan variants"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""plans"",
            ""using"": ""(active = true)"",
            ""policy"": ""Public can read active plans"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""rider_rate_tables"",
            ""using"": ""(status = 'active'::text)"",
            ""policy"": ""Public can read active rider rate tables"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""rider_rate_entries"",
            ""using"": ""(EXISTS ( SELECT 1\n   FROM rider_rate_tables rrt\n  WHERE ((rrt.id = rider_rate_entries.rider_rate_table_id) AND (rrt.status = 'active'::text))))"",
            ""policy"": ""Public can read rider rate entries"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""rate_entries"",
            ""using"": ""(EXISTS ( SELECT 1\n   FROM rate_tables rt\n  WHERE ((rt.id = rate_entries.rate_table_id) AND (rt.status = 'active'::text))))"",
            ""policy"": ""Public can read rate entries"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""riders"",
            ""using"": ""(active = true)"",
            ""policy"": ""Public can read active riders"",
            ""command"": ""SELECT"",
            ""with_check"": null
        },
        {
            ""roles"": [
                ""anon"",
                ""authenticated""
            ],
            ""table"": ""plan_variant_riders"",
            ""using"": ""(active = true)"",
            ""policy"": ""Public can read active plan variant riders"",
            ""command"": ""SELECT"",
            ""with_check"": null
        }
    ],
    ""functions"": null,
    ""foreign_keys"": [
        {
            ""table"": ""plan_variants"",
            ""column"": ""plans_id"",
            ""constraint"": ""plan_variants_plans_id_fkey"",
            ""references_table"": ""plans"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""rate_tables"",
            ""column"": ""plan_variant_id"",
            ""constraint"": ""rate_tables_plan_variant_id_fkey"",
            ""references_table"": ""plan_variants"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""rate_entries"",
            ""column"": ""rate_table_id"",
            ""constraint"": ""rate_entries_rate_table_id_fkey"",
            ""references_table"": ""rate_tables"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""plan_variant_riders"",
            ""column"": ""plan_variant_id"",
            ""constraint"": ""plan_variant_riders_plan_variant_id_fkey"",
            ""references_table"": ""plan_variants"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""plan_variant_riders"",
            ""column"": ""rider_id"",
            ""constraint"": ""plan_variant_riders_rider_id_fkey"",
            ""references_table"": ""riders"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""rider_rate_tables"",
            ""column"": ""rider_id"",
            ""constraint"": ""rider_rate_tables_rider_id_fkey"",
            ""references_table"": ""riders"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""rider_rate_tables"",
            ""column"": ""plan_variant_id"",
            ""constraint"": ""rider_rate_tables_plan_variant_id_fkey"",
            ""references_table"": ""plan_variants"",
            ""references_column"": ""id""
        },
        {
            ""table"": ""rider_rate_entries"",
            ""column"": ""rider_rate_table_id"",
            ""constraint"": ""rider_rate_entries_rider_rate_table_id_fkey"",
            ""references_table"": ""rider_rate_tables"",
            ""references_column"": ""id""
        }
    ]
}"
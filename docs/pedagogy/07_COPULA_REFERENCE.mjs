import {makeContextualFormReference} from './07_AUXILIARY_REFERENCE.mjs';
// Five original copula forms; independently observed in contexts, no bare lemma credit.
const authored=[
  {
    "key": "L-A01-007",
    "form": "am",
    "role": "present_inflection",
    "grammar": "G03.am",
    "minChapter": 2,
    "scene": "Сообщение о состоянии или местонахождении",
    "rows": [
      {
        "expected": "I am ready",
        "meaning": "Я готов",
        "wrong": "I am not ready",
        "wrongMeaning": "Я не готов",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-K08-020",
            "form": "ready"
          }
        ],
        "grammar": [
          "G03.am"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "I am here",
        "meaning": "Я здесь",
        "wrong": "He is here",
        "wrongMeaning": "Он здесь",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-A01-008",
            "form": "here"
          }
        ],
        "grammar": [
          "G03.am"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "I am there",
        "meaning": "Я там",
        "wrong": "He is there",
        "wrongMeaning": "Он там",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-A06-005",
            "form": "there"
          }
        ],
        "grammar": [
          "G03.am"
        ],
        "scene": "Состояние и местонахождение"
      }
    ]
  },
  {
    "key": "L-A01-007",
    "form": "is",
    "role": "present_inflection",
    "grammar": "G04.he",
    "minChapter": 2,
    "scene": "Сообщение о состоянии или местонахождении",
    "rows": [
      {
        "expected": "He is ready",
        "meaning": "Он готов",
        "wrong": "He is not ready",
        "wrongMeaning": "Он не готов",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-A01-001",
            "form": "he"
          },
          {
            "id": "L-K08-020",
            "form": "ready"
          }
        ],
        "grammar": [
          "G04.he"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "He is here",
        "meaning": "Он здесь",
        "wrong": "She is here",
        "wrongMeaning": "Она здесь",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-A01-001",
            "form": "he"
          },
          {
            "id": "L-A01-008",
            "form": "here"
          }
        ],
        "grammar": [
          "G04.he"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "He is there",
        "meaning": "Он там",
        "wrong": "She is there",
        "wrongMeaning": "Она там",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-A01-001",
            "form": "he"
          },
          {
            "id": "L-A06-005",
            "form": "there"
          }
        ],
        "grammar": [
          "G04.he"
        ],
        "scene": "Состояние и местонахождение"
      }
    ]
  },
  {
    "key": "L-A01-007",
    "form": "are",
    "role": "present_inflection",
    "grammar": "G03.are",
    "minChapter": 2,
    "scene": "Сообщение о состоянии или местонахождении",
    "rows": [
      {
        "expected": "You are ready",
        "meaning": "Вы готовы",
        "wrong": "You are not ready",
        "wrongMeaning": "Вы не готовы",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-K08-020",
            "form": "ready"
          }
        ],
        "grammar": [
          "G03.are"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "You are here",
        "meaning": "Вы здесь",
        "wrong": "They are here",
        "wrongMeaning": "Они здесь",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-A01-008",
            "form": "here"
          }
        ],
        "grammar": [
          "G03.are"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "You are there",
        "meaning": "Вы там",
        "wrong": "They are there",
        "wrongMeaning": "Они там",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-A06-005",
            "form": "there"
          }
        ],
        "grammar": [
          "G03.are"
        ],
        "scene": "Состояние и местонахождение"
      }
    ]
  },
  {
    "key": "L-A01-007",
    "form": "was",
    "role": "past",
    "grammar": "G52.was",
    "minChapter": 12,
    "scene": "Сообщение о состоянии или местонахождении",
    "rows": [
      {
        "expected": "I was ready yesterday",
        "meaning": "Я был готов вчера",
        "wrong": "I was not ready yesterday",
        "wrongMeaning": "Я не был готов вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-K08-020",
            "form": "ready"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.was"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "I was here yesterday",
        "meaning": "Я был здесь вчера",
        "wrong": "He was here yesterday",
        "wrongMeaning": "Он был здесь вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-A01-008",
            "form": "here"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.was"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "I was there yesterday",
        "meaning": "Я был там вчера",
        "wrong": "He was there yesterday",
        "wrongMeaning": "Он был там вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-001",
            "form": "I"
          },
          {
            "id": "L-A06-005",
            "form": "there"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.was"
        ],
        "scene": "Состояние и местонахождение"
      }
    ]
  },
  {
    "key": "L-A01-007",
    "form": "were",
    "role": "past",
    "grammar": "G52.were",
    "minChapter": 12,
    "scene": "Сообщение о состоянии или местонахождении",
    "rows": [
      {
        "expected": "You were ready yesterday",
        "meaning": "Вы были готовы вчера",
        "wrong": "You were not ready yesterday",
        "wrongMeaning": "Вы не были готовы вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-K08-020",
            "form": "ready"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.were"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "You were here yesterday",
        "meaning": "Вы были здесь вчера",
        "wrong": "They were here yesterday",
        "wrongMeaning": "Они были здесь вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-A01-008",
            "form": "here"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.were"
        ],
        "scene": "Состояние и местонахождение"
      },
      {
        "expected": "You were there yesterday",
        "meaning": "Вы были там вчера",
        "wrong": "They were there yesterday",
        "wrongMeaning": "Они были там вчера",
        "alternatives": [],
        "lexical": [
          {
            "id": "L-P06-002",
            "form": "you"
          },
          {
            "id": "L-A06-005",
            "form": "there"
          },
          {
            "id": "L-K06-003",
            "form": "yesterday"
          }
        ],
        "grammar": [
          "G52.were"
        ],
        "scene": "Состояние и местонахождение"
      }
    ]
  }
];
export const makeCopulaReference=(source,map,route,model)=>makeContextualFormReference(source,map,route,model,authored,'finite_copula_context');

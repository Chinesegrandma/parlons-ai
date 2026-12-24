import type { Topic } from "./types";
import { catalog } from "./catalog";
import { sceneVariants } from "./scene-variants";

type Group = {category:string; id:string; zh:string; en:string; topics:Topic[]; variants:string[]};
export const practiceGroups: Group[] = [
  {
    "category": "admin",
    "id": "bank",
    "zh": "银行",
    "en": "Banking",
    "topics": [
      "bank_card",
      "bank_transfer"
    ],
    "variants": []
  },
  {
    "category": "admin",
    "id": "health",
    "zh": "医疗健康",
    "en": "Healthcare",
    "topics": [
      "doctor",
      "symptoms",
      "pharmacy"
    ],
    "variants": []
  },
  {
    "category": "admin",
    "id": "housing",
    "zh": "住房",
    "en": "Housing",
    "topics": [
      "renting",
      "edl",
      "repair",
      "deposit"
    ],
    "variants": [
      "联系房东"
    ]
  },
  {
    "category": "admin",
    "id": "paperwork",
    "zh": "行政手续",
    "en": "Public administration",
    "topics": [
      "caf",
      "residence",
      "ameli"
    ],
    "variants": []
  },
  {
    "category": "admin",
    "id": "insurance",
    "zh": "保险",
    "en": "Insurance",
    "topics": [],
    "variants": [
      "购买保险"
    ]
  },
  {
    "category": "admin",
    "id": "services",
    "zh": "邮寄与客服",
    "en": "Postal & customer services",
    "topics": [
      "post",
      "parcel",
      "customer_service"
    ],
    "variants": []
  },
  {
    "category": "admin",
    "id": "emergency",
    "zh": "紧急情况",
    "en": "Emergencies",
    "topics": [
      "report_theft",
      "emergency_call"
    ],
    "variants": []
  },
  {
    "category": "daily",
    "id": "clarify",
    "zh": "听不懂的时候",
    "en": "When you don’t understand",
    "topics": [
      "clarify"
    ],
    "variants": []
  },
  {
    "category": "daily",
    "id": "food",
    "zh": "餐饮",
    "en": "Food & drink",
    "topics": [
      "restaurant",
      "cafe",
      "bakery"
    ],
    "variants": [
      "外卖送错"
    ]
  },
  {
    "category": "daily",
    "id": "shopping",
    "zh": "购物",
    "en": "Shopping",
    "topics": [
      "shopping",
      "return_item"
    ],
    "variants": []
  },
  {
    "category": "daily",
    "id": "transport",
    "zh": "出行",
    "en": "Transport & directions",
    "topics": [
      "transport",
      "travel",
      "train_refund",
      "hotel"
    ],
    "variants": []
  },
  {
    "category": "daily",
    "id": "phone",
    "zh": "手机套餐",
    "en": "Phone plans",
    "topics": [
      "phone_plan",
      "phone_cancel"
    ],
    "variants": []
  },
  {
    "category": "daily",
    "id": "personal",
    "zh": "个人服务",
    "en": "Personal services",
    "topics": [],
    "variants": [
      "理发"
    ]
  },
  {
    "category": "social",
    "id": "meeting",
    "zh": "认识新朋友",
    "en": "Meeting people",
    "topics": [
      "self_intro"
    ],
    "variants": [
      "参加聚会",
      "见朋友的父母"
    ]
  },
  {
    "category": "social",
    "id": "friends",
    "zh": "朋友相处",
    "en": "Friendships",
    "topics": [
      "friends",
      "lunch"
    ],
    "variants": [
      "表达不满"
    ]
  },
  {
    "category": "social",
    "id": "plans",
    "zh": "邀请与约定",
    "en": "Invitations & plans",
    "topics": [
      "invite",
      "decline"
    ],
    "variants": []
  },
  {
    "category": "study",
    "id": "school",
    "zh": "学校",
    "en": "School",
    "topics": [
      "course",
      "teacher"
    ],
    "variants": []
  },
  {
    "category": "study",
    "id": "work",
    "zh": "工作",
    "en": "Work",
    "topics": [
      "report",
      "first_day",
      "disagree"
    ],
    "variants": [
      "同事闲聊",
      "工作电话",
      "薪资沟通"
    ]
  }
];
export const sceneTitle = (topic:Topic, language:"zh"|"en") => catalog.find(s=>s.id===topic)?.[language] || topic;
export function groupContent(group:Group) {
  return {scenes: group.topics.map(id=>catalog.find(s=>s.id===id)!).filter(Boolean), variants:group.variants.map(name=>sceneVariants.find(v=>v.zh===name)!).filter(Boolean)};
}

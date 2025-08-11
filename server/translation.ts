export interface TranslationResult {
  originalText: string;
  translatedText: string;
  detectedLanguage?: string;
}

// Dictionary for common nursery and flower terms
const translationDictionary: Record<string, string> = {
  // Plant types
  'flower': '花',
  'flowers': '花卉',
  'plant': '植物',
  'plants': '植物',
  'tree': '树',
  'trees': '树木',
  'fruit': '水果',
  'vegetable': '蔬菜',
  'herb': '草药',
  'herbs': '草药',
  'seedling': '幼苗',
  'seedlings': '幼苗',
  
  // Colors
  'red': '红色',
  'pink': '粉色',
  'white': '白色',
  'yellow': '黄色',
  'purple': '紫色',
  'blue': '蓝色',
  'orange': '橙色',
  'green': '绿色',
  
  // Common descriptors
  'beautiful': '美丽',
  'colorful': '多彩',
  'fragrant': '芳香',
  'outdoor': '户外',
  'indoor': '室内',
  'annual': '一年生',
  'perennial': '多年生',
  'blooming': '开花',
  'fresh': '新鲜',
  'healthy': '健康',
  'organic': '有机',
  'natural': '天然',
  'bright': '明亮',
  'vibrant': '鲜艳',
  
  // Sizes
  'small': '小',
  'medium': '中等',
  'large': '大',
  'mini': '迷你',
  'giant': '巨大',
  
  // Common flower names
  'rose': '玫瑰',
  'roses': '玫瑰花',
  'tulip': '郁金香',
  'tulips': '郁金香',
  'sunflower': '向日葵',
  'sunflowers': '向日葵',
  'daisy': '雏菊',
  'daisies': '雏菊',
  'lily': '百合',
  'lilies': '百合花',
  'orchid': '兰花',
  'orchids': '兰花',
  'chrysanthemum': '菊花',
  'chrysanthemums': '菊花',
  'peony': '牡丹',
  'peonies': '牡丹花',
  'carnation': '康乃馨',
  'carnations': '康乃馨',
  
  // Fruits
  'apple': '苹果',
  'lemon': '柠檬',
  'cherry': '樱桃',
  'peach': '桃子',
  'pear': '梨',
  'grape': '葡萄',
  'strawberry': '草莓',
  
  // Common phrases
  'perfect for': '非常适合',
  'garden': '花园',
  'gardening': '园艺',
  'care': '护理',
  'easy to grow': '易于种植',
  'low maintenance': '低维护',
  'drought tolerant': '耐旱',
  'sun loving': '喜阳',
  'shade tolerant': '耐阴',
};

/**
 * Simple dictionary-based translation from English to Chinese
 */
export async function translateToChineseSimplified(text: string): Promise<TranslationResult> {
  try {
    if (!text || text.trim().length === 0) {
      return {
        originalText: text,
        translatedText: text,
      };
    }

    let translatedText = text.toLowerCase();
    
    // Replace words using dictionary
    for (const [english, chinese] of Object.entries(translationDictionary)) {
      const regex = new RegExp(`\\b${english}\\b`, 'gi');
      translatedText = translatedText.replace(regex, chinese);
    }
    
    // If no translation found, keep original
    if (translatedText === text.toLowerCase()) {
      translatedText = text;
    }

    return {
      originalText: text,
      translatedText: translatedText,
    };
  } catch (error) {
    console.error('Translation error:', error);
    return {
      originalText: text,
      translatedText: text,
    };
  }
}

/**
 * Translate category from English to Chinese
 */
export function translateCategory(englishCategory: string): string {
  const categoryMap: Record<string, string> = {
    'outdoor flowers': '户外花卉',
    'fruit plants': '果树植物',
  };
  
  return categoryMap[englishCategory] || englishCategory;
}

/**
 * Translate product data to Chinese
 */
export async function translateProduct(productData: {
  name: string;
  description: string;
  category: string;
}) {
  try {
    const [nameResult, descriptionResult] = await Promise.all([
      translateToChineseSimplified(productData.name),
      translateToChineseSimplified(productData.description),
    ]);

    return {
      nameZh: nameResult.translatedText,
      descriptionZh: descriptionResult.translatedText,
      categoryZh: translateCategory(productData.category),
    };
  } catch (error) {
    console.error('Product translation error:', error);
    return {
      nameZh: productData.name,
      descriptionZh: productData.description,
      categoryZh: productData.category,
    };
  }
}
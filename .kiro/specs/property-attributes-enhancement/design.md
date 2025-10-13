# Design Document

## Overview

Розширення існуючої системи нерухомості додатковими атрибутами для кращого опису об'єктів. Дизайн фокусується на додаванні нових полів до існуючої таблиці `properties` та оновленні відповідних TypeScript інтерфейсів, компонентів та API.

## Architecture

### Database Schema Changes

Додавання нових полів до існуючої таблиці `properties`:

```sql
-- Додаткові характеристики житла
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS property_subtype TEXT;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS is_new_building BOOLEAN DEFAULT false;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS construction_year INTEGER;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS energy_efficiency TEXT;

-- Додаткові зручності
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS has_balcony BOOLEAN DEFAULT false;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS balcony_type TEXT;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS parking_type TEXT;
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS has_parking BOOLEAN DEFAULT false;

-- Додаткові валідації
ALTER TABLE public.properties ADD CONSTRAINT check_property_subtype
  CHECK (property_subtype IN ('studio', '1-room', '2-room', '3-room', '4-room', '5-room', 'penthouse', 'duplex', 'family_house', 'villa', 'townhouse', 'cottage'));

ALTER TABLE public.properties ADD CONSTRAINT check_energy_efficiency
  CHECK (energy_efficiency IN ('A++', 'A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G'));

ALTER TABLE public.properties ADD CONSTRAINT check_balcony_type
  CHECK (balcony_type IN ('balcony', 'loggia', 'terrace', 'french_balcony'));

ALTER TABLE public.properties ADD CONSTRAINT check_parking_type
  CHECK (parking_type IN ('garage', 'underground', 'surface', 'street'));
```

### Data Model Updates

Оновлення TypeScript інтерфейсів:

```typescript
export type PropertySubtype =
  | "studio"
  | "1-room"
  | "2-room"
  | "3-room"
  | "4-room"
  | "5-room"
  | "penthouse"
  | "duplex"
  | "family_house"
  | "villa"
  | "townhouse"
  | "cottage";

export type EnergyEfficiency =
  | "A++"
  | "A+"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G";
export type BalconyType = "balcony" | "loggia" | "terrace" | "french_balcony";
export type ParkingType = "garage" | "underground" | "surface" | "street";

export interface EnhancedRealEstateProperty extends RealEstateProperty {
  // Додаткові характеристики
  property_subtype?: PropertySubtype;
  is_new_building?: boolean;
  construction_year?: number;
  energy_efficiency?: EnergyEfficiency;

  // Зручності
  has_balcony?: boolean;
  balcony_type?: BalconyType;
  has_parking?: boolean;
  parking_type?: ParkingType;
}
```

## Components and Interfaces

### 1. PropertyForm Component Updates

**Файл:** `components/PropertyForm.vue`

Додавання нових полів форми:

- Підтип нерухомості (для квартир: студія, 1-кімнатна, 2-кімнатна, тощо)
- Чекбокс "Новобудова" з умовним полем року здачі
- Поле року побудови для вторинного житла
- Селектор енергетичної ефективності
- Чекбокс "Балкон/Лоджія" з типом
- Чекбокс "Паркінг" з типом

### 2. PropertyFilters Component Updates

**Файл:** `components/PropertyFilters.vue`

Додавання нових фільтрів:

- Фільтр за підтипом нерухомості
- Фільтр "Тільки новобудови"
- Діапазон року побудови
- Фільтр за енергетичною ефективністю
- Фільтри за наявністю балкону та паркінгу

### 3. PropertyCard Component Updates

**Файл:** `components/PropertyCard.vue`

Відображення нових атрибутів:

- Підтип нерухомості в заголовку
- Іконки для балкону та паркінгу
- Позначка "Новобудова" або рік побудови
- Енергетична ефективність (якщо вказана)

### 4. PropertyDetails Page Updates

**Файл:** `pages/properties/[id].vue`

Детальне відображення всіх нових атрибутів у структурованому вигляді.

## Data Models

### Enhanced Property Interface

```typescript
export interface EnhancedPropertyFilters extends PropertyFilters {
  property_subtype?: PropertySubtype[];
  is_new_building?: boolean;
  construction_year_min?: number;
  construction_year_max?: number;
  energy_efficiency?: EnergyEfficiency[];
  has_balcony?: boolean;
  balcony_type?: BalconyType[];
  has_parking?: boolean;
  parking_type?: ParkingType[];
}
```

### Validation Rules

```typescript
export const propertyValidationRules = {
  property_subtype: {
    required: false,
    validValues: [
      "studio",
      "1-room",
      "2-room",
      "3-room",
      "4-room",
      "5-room",
      "penthouse",
      "duplex",
      "family_house",
      "villa",
      "townhouse",
      "cottage",
    ],
  },
  construction_year: {
    required: false,
    min: 1800,
    max: new Date().getFullYear() + 5,
  },
  energy_efficiency: {
    required: false,
    validValues: ["A++", "A+", "A", "B", "C", "D", "E", "F", "G"],
  },
};
```

## Error Handling

### Database Migration Error Handling

1. **Перевірка існування полів** перед додаванням
2. **Транзакційна міграція** з можливістю відкату
3. **Валідація даних** після міграції
4. **Логування помилок** для діагностики

### Form Validation

1. **Клієнтська валідація** в реальному часі
2. **Серверна валідація** перед збереженням
3. **Користувацькі повідомлення** про помилки словацькою мовою
4. **Fallback значення** для необов'язкових полів

## Testing Strategy

### Unit Tests

1. **Валідація нових полів** в TypeScript інтерфейсах
2. **Тестування форм** з новими полями
3. **Тестування фільтрів** з новими параметрами
4. **Тестування API** з розширеними даними

### Integration Tests

1. **Тестування міграції** бази даних
2. **Тестування повного циклу** створення/редагування нерухомості
3. **Тестування пошуку** з новими фільтрами
4. **Тестування відображення** нових атрибутів

### Database Migration Testing

```sql
-- Тестова міграція з перевіркою
DO $$
BEGIN
  -- Перевірка існування таблиці
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'properties') THEN
    -- Додавання полів тільки якщо вони не існують
    IF NOT EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'property_subtype') THEN
      ALTER TABLE public.properties ADD COLUMN property_subtype TEXT;
    END IF;
    -- Інші поля...
  END IF;
END $$;
```

## Performance Considerations

### Database Indexes

Додавання індексів для нових полів:

```sql
CREATE INDEX IF NOT EXISTS idx_properties_subtype ON public.properties(property_subtype);
CREATE INDEX IF NOT EXISTS idx_properties_new_building ON public.properties(is_new_building);
CREATE INDEX IF NOT EXISTS idx_properties_construction_year ON public.properties(construction_year);
CREATE INDEX IF NOT EXISTS idx_properties_energy_efficiency ON public.properties(energy_efficiency);
CREATE INDEX IF NOT EXISTS idx_properties_parking ON public.properties(has_parking, parking_type);
CREATE INDEX IF NOT EXISTS idx_properties_balcony ON public.properties(has_balcony, balcony_type);
```

### Query Optimization

1. **Композитні індекси** для часто використовуваних комбінацій фільтрів
2. **Партіціонування** за типом нерухомості (якщо потрібно)
3. **Кешування** результатів пошуку з новими фільтрами

## Localization

### Slovak Language Support

Всі нові поля та значення повинні мати словацькі переклади:

```typescript
export const propertyLabels = {
  sk: {
    property_subtype: "Typ bytu",
    is_new_building: "Novostavba",
    construction_year: "Rok výstavby",
    energy_efficiency: "Energetická efektívnosť",
    has_balcony: "Balkón/Lodžia",
    has_parking: "Parkovanie",
  },
};
```

## Migration Strategy

### Phase 1: Database Schema

1. Створення нової міграції з додаванням полів
2. Додавання індексів
3. Тестування на staging середовищі

### Phase 2: Backend Updates

1. Оновлення TypeScript типів
2. Оновлення API endpoints
3. Додавання валідації

### Phase 3: Frontend Updates

1. Оновлення форм
2. Оновлення фільтрів
3. Оновлення відображення

### Phase 4: Testing & Deployment

1. Комплексне тестування
2. Поступовий rollout
3. Моніторинг продуктивності

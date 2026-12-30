# HSK-test illustrations

The HSK test uses ChinaChild renders. TestArt resolves the typed name in
lib/hsk-test/artwork.ts to /hsk-test/<name>.webp.

All heavy raster art is WebP (high quality, q86–90) for fast loads. The three
small flat badges stay PNG — they encode smaller than WebP at that size.

## 3D objects (transparent) — storytelling + steps
| File                 | Object                          | Used in |
|----------------------|---------------------------------|---------|
| `shape-folder.webp`  | папка с орбитой                 | step 3 «Покажем уровень» |
| `shape-pro.webp`   | буквы PRO из фольги                      | step 1 «Зададим вопросы» |
| `shape-spinner.webp` | лоадер-кольцо + стрелка         | step 2 «Посчитаем ответы» |
| `shape-toggle.webp`  | оранжевый тумблер               | step 4 «Подберём курс» |
| `result-shapes.webp` | курсор, звезда и плюс (кластер)  | result hero, result preview |
| `hsk-error-display.webp`        | глянцевый тёмный «девайс»       | «Типичная ошибка» collage |
| `rings.webp`         | кольца                          | «Вопросы по структуре HSK» |

## Per-level hero / grid art (transparent 3D)
| File              | Where |
|-------------------|-------|
| `hsk-1.webp`      | HSK 1 hero + grid card |
| `hsk-2.webp`      | HSK 2 hero + grid card |
| `hsk-3.webp`      | HSK 3 hero + grid card |
| `hsk-4.webp` / `hsk-4-dark.webp` | HSK 4 hero + grid (theme variants) |
| `hsk-ladder-1…4.webp` | «Что дальше» ladder/dial, one per level |

## Backgrounds / photos
| File                | Where |
|---------------------|-------|
| `sky.webp`          | панель неба за mock-ом в «Как устроен тест» |
| `gradient.webp`     | фон карточки «Вопросы по структуре HSK» |
| `hero-people.webp`  | promo-hero фан из трёх фото (landing) |
| `result-photo.webp` | фото результата (слоёная карточка) |
| `card1…4.jpg`       | текстуры пастельных карточек в «Типичная ошибка» |

## Badges / vector
| File             | Where |
|------------------|-------|
| `icon1…3.png`    | бейджи «Как устроен тест» 2160×1134, размер для экрана подбирает Next Image |
| `hero-badge.svg` | значок ChinaChild на promo-hero |
| `blue-arrow.svg` | стрелка |

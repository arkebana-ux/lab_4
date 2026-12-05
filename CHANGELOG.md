# Changelog

Все значимые изменения дизайн-системы EduKit документируются в этом файле.
Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/),
версионирование — по [Semantic Versioning](https://semver.org/lang/ru/).

## [1.1.0] — 2026-12-05

### Added
- Тёмная тема: набор семантических токенов `semantic-dark.json` и `tokens-dark.css`
- Глобальный переключатель темы в Storybook (`preview.js`)
- Страницы Foundations/Tokens: цвета, типографика, отступы, радиусы, тени, движение
- Компонент `Pagination` с состояниями current/disabled

### Changed
- `Button`: фокус-ринги переведены на токен `shadow.focus`
- `CourseCard`: обложка собирается из градиентных вариантов accent

## [1.0.0] — 2026-12-05

### Added
- Дизайн-токены в формате W3C Design Tokens: colors, typography, spacing, radii, shadows, motion
- Сборка CSS-переменных через Style Dictionary
- Атомы: Button, Input, Badge, Avatar, Spinner
- Молекулы: FormField, SearchBar, Pagination
- Организмы: Header, CourseCard
- Storybook-документация и публикация статической сборки
- GitHub Actions workflow для визуальной регрессии в Chromatic

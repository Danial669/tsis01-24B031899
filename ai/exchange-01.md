---
id: 1
date: 2026-12-03
tool: Claude (claude.ai agent session with file, shell and browser-test tools)
model: claude-sonnet-5-5 (configured model id; the serving model may differ)
stage: planning
---
## Prompt summary

I attached the TSIS #01 lecture slides, the submission guide and the repository template and asked for help doing the assignment. In a second message I asked the assistant to simply list what it still needed from me.

## Exact prompt

Message 1 (Thu 2026-12-03 15:31, attachments: `tsis01-template.zip`, `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, `TSIS_01_Submission_Guide.pdf`):

```
привет мне нужно зделать тсис помоги мне
```

The assistant asked three multiple-choice questions in the interface; my answers were: style "Тёмный техно-минимализм", stack "Чистый HTML/CSS/JS, без логина (Recommended)", status "Пока ничего не сделано".

Message 2 (15:37):

```
просто скажи чего тебе не хватает я посраюясь написать тут
```

## Complete response

Response to message 1 (after reading the slides, the guide and the template files):

```
Привет! Я прочитал задание, гайд по сдаче и шаблон. Это личный сайт на трёх языках (kk/ru/en) плюс пакет документов, и всё сдаётся через публичный GitHub-репозиторий и форму. **Дедлайн: воскресенье, 6 декабря, 23:59.**

**Что сделаю я:**
- Сайт: HTML, CSS и JS. Три языка, `data-testid` и `data-section` по правилам гайда, адаптивная вёрстка, alt-тексты.
- Все файлы шаблона: `requirements.csv` (8 FR, 6 NFR, 6 US с AC), `tests.csv`, диаграммы Mermaid, вайрфреймы, тексты `docs/01–08`, `README`, `AGENTS`, `LICENSES`, `submission.json`.
- Реальные автотесты (Playwright) на сайте, со скриншотами.
- `01_Report.pdf`, `03_AI_Evidence.pdf`, `05_presentation.pptx`, `04_Demo.txt`, `02_Source.txt`.

**Что могу сделать только ты** (в задании сказано: «report only real…», иначе нарушение честности):
1. Создать публичный репо `tsis01-<ID>` из шаблона на GitHub, запушить и поставить тег `v1.0`.
2. Создать аккаунт InfinityFree, загрузить `src/` и дать мне HTTPS-ссылку.
3. Реальный ручной тест с другим человеком.
4. Реальные чекпоинты с преподавателем (`08_checkpoints.md`). Если их ещё не было, я так и напишу.
5. Заполнить форму в Teams.

**Мне нужны от тебя данные (только то, что готов публиковать):**
- Student ID, ФИО, группа
- Специальность в KBTU и предыдущая школа
- Интересы и хобби, достижения, внеучебные активности
- Пройденные предметы (какие показать)
- Проекты (название и одна строка о каждом, ссылки только если безопасно)
- Планы на будущее
- Контакт без лишних данных: email или GitHub/LinkedIn/Telegram username
- Фото, если хочешь (своё или без него)
- Какой AI-инструмент и модель ты реально использовал

Без телефона, адреса, оценок и документов. Я не буду выдумывать факты о тебе: всё, чего не хватает, оставлю явно помеченным.
```

Response to message 2 (15:37):

```
Вот список того, что мне нужно. Пиши коротко, в любом порядке, и что не хочешь публиковать, просто пропусти.

**Обязательно:**
1. **Student ID, ФИО, группа.** Это нужно для `submission.json` и названия репозитория. На сам сайт ID выносить необязательно.
2. **Специальность в KBTU и курс.**
3. **Предыдущая школа.** Название и город, если готов публиковать.
4. **Интересы и хобби**, 3–6 пунктов.
5. **Пройденные предметы.** 5–8 штук, по каждому одна строка о том, чему научился.
6. **Проекты.** Название и одна строка, что делает проект. Это могут быть учебные проекты, ссылку давай только если её безопасно публиковать.
7. **Планы на будущее.** Учёба и карьера, 2–3 предложения.
8. **Контакт.** Только email или username в GitHub, LinkedIn или Telegram, без телефона.
9. **AI-инструмент и модель, которыми ты реально пользовался.** Например, «Claude Sonnet 5.5» или «ChatGPT». Это нужно для AI-логов, и выдумывать я его не буду.

**Если есть, но необязательно:**
- Достижения: олимпиады, сертификаты, награды. Только то, что можешь честно подтвердить.
- Внеучебные активности: клубы, волонтёрство, спорт.
- Фото. Если нет, сделаю сайт без него или с аббревиатурой-инициалами.
- Желаемый поддомен, например `<ID>.freedev.app`, и логин на GitHub.

**Про языки.** Тексты на kk/ru/en я переведу сам из твоих данных. Ты как носитель должен потом прочитать казахский и русский и поправить, потому что в задании непереведённый или неточный текст считается невыполненным требованием.
```

Reply after my answers to the three questions (before message 2):

```
Принято: тёмный техно-минимализм, чистый HTML/CSS/JS без логина, всё с нуля. Мне нужны твои данные для сайта, список есть в моём сообщении выше. Как только пришлёшь, начну сборку.

Пока их нет, расскажу, что будет дальше:

1. **Сайт и документы.** Я собираю всё по шаблону, а то, чего мне не хватает, оставляю помеченным.
2. **GitHub.** Ты создаёшь публичный репозиторий `tsis01-<ID>` из шаблона. Я отдам тебе готовые файлы и список коммитов с осмысленными сообщениями, чтобы не заливать всё одним коммитом.
3. **InfinityFree.** Ты создаёшь аккаунт и загружаешь `src/` в `htdocs`, потом присылаешь мне HTTPS-ссылку. Я прогоню по ней реальные тесты на трёх языках на десктопе и в мобильном размере.
4. **Ручной тест и чекпоинты.** Эти записи должны быть настоящими. Если чекпоинтов с преподавателем ещё не было, в `08_checkpoints.md` будет написано, что их не было.

Пришли данные одним сообщением, любым списком. Остальное я соберу сам.
```

## Output used

The split between "what the assistant does" and "what only I can do", the list of data to give, and the choices of style and stack. I used the list to send my real facts.

## Problems found

- The first plan estimated "8 FR, 6 NFR, 6 US" (the minimums); the final requirements are larger (11 FR, 8 NFR, 14 US, 17 AC).
- The plan did not warn yet that the group field was ambiguous; I wrote my lecture time slot instead of a group code (see open question in `01_requirements.md`).

## Changes made

Requirements were extended after the plan; the group value is still open. I decided to publish no photo.

## Verification sources

TSIS #01 slides (tasks T1 to T8, required content, submission package), TSIS #01 Submission Guide (repository structure, file formats, markers, integrity rules).

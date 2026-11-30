# Astro Starter Kit: Minimal

## Добавление видео

Видео на странице `/videos` берутся из `src/data/videos.json`. Добавьте объект со ссылкой на YouTube в начало массива, чтобы новый выпуск появился первым:

```json
{
  "url": "https://www.youtube.com/watch?v=AL7AqILCzvg",
  "title": "Название видео",
  "description": "Краткое описание выпуска"
}
```

Обязательно только поле `url`. Поля `title` и `description` необязательны; без названия появится подпись `Video 01`, `Video 02` и т. д. Поддерживаются ссылки `youtube.com/watch`, `youtu.be`, `youtube.com/shorts`, `youtube.com/live` и `youtube.com/embed`. Метки времени и прочие параметры ссылки не переносятся: видео открываются с начала.

После изменения файла выполните `npm run build` и опубликуйте сайт обычным способом. Неверная ссылка остановит сборку с указанием файла. На GitHub Pages обновление публикуется автоматически после отправки изменений в `main`.

Проигрыватель загружается лениво с `youtube-nocookie.com`. Если воспроизведение на сайте недоступно, под каждым видео есть ссылка «Watch on YouTube».

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

# NextJS client for movies api

This is a training project for [RS School React course](https://github.com/rolling-scopes-school/tasks/tree/master/react).

## Task description [RSS NextJS task](https://github.com/rolling-scopes-school/tasks/blob/master/react/modules/tasks/nextjs-ssr-ssg.md)

1. Application should function in accordance to the requirements provided in the previous modules, if they do not contradict with the new requirements provided in this module.
2. Add internationalization via next-intl. Your application must support at least 2 languages. The language can be changed via switcher on the client. There is no need to translate the data that comes from the API.
3. Add a shared layout for pages.
4. Add 404 page.
5. Images must be rendered via an Image component from next/image.
6. Links must be rendered via a Link component from the next-intl createNavigation function. The "createNavigation" function is a wrapper on top on Next.js navigation with supporting locales.
7. All static requests must be done from the server. Example how to adopt searchParams to the next.js, Fetching data. Dynamic requests (depends on search params for example) still can be done from the client via rtk-query\tanstack-query etc.
8. Move render of components to the server as much as possible. E.g., static markup, components without state\hooks usage.
9. Csv file from the Redux task must be compiled on the server.
10. The first loading page should come from the server, and saving requests from previous task can be left as is (no need to migrate).

## To start

```bash
npm i
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

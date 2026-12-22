# Paper Todo

A small todo app that looks like a page from a paper notebook. I built it to learn **TypeScript** with **Redux Toolkit**.

**Live demo:** [paper-todo-ashy.vercel.app](https://paper-todo-ashy.vercel.app/)

![Todo list](src/assets/pages/base.png)

| Edit a task                               | Confirm before erasing                        |
| ----------------------------------------- | --------------------------------------------- |
| ![Edit mode](src/assets/pages/update.png) | ![Delete dialog](src/assets/pages/delete.png) |

## Features

- Add, edit, complete and erase tasks
- Filter by **All / Active / Done**
- Completed tasks move to the bottom of the list
- Tasks are saved in `localStorage`
- **Erase all** button with a sticky-note confirmation
- **Weekly planner**: give a task a day, see the week (Mon–Sun) with dates, click a day to filter the list
- **Pomodoro timer** per task: 25 min focus / 5 min break with a cute alarm clock, ringing alarm and a count of finished sessions
- Sticky-note dialogs for an empty task and for erasing

## What I Learned

**TypeScript**

- Typing data with `interface`, for example `TodoType` with `id`, `content` and `done`.
- Union types limit a value to a few options: `type FilterType = 'all' | 'active' | 'done'`.
- `Record<FilterType, string>` makes sure every filter has a message.
- Typing props, events and actions: `KeyboardEvent<HTMLInputElement>`, `PayloadAction<string>`.

**Redux Toolkit**

- One `todoSlice` holds the todos and the active filter.
- Reducers can change state directly (`todo.done = !todo.done`) because Redux Toolkit uses Immer.
- Typed hooks `useAppDispatch` and `useAppSelector` are created once, so the state type is never written again.
- `store.subscribe` saves the todos to `localStorage` after every change, so the reducers stay pure.

```ts
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

**React**

- Derived state: the filtered and sorted list is calculated on each render, not stored.
- `useRef` puts the cursor back in the input after a dialog closes.
- `useId` gives each dialog a unique id.
- Callback props: the dialog calls `onConfirm`, and `TodoItem` decides what to delete.
- `crypto.randomUUID()` creates unique ids.

**MUI**

- `Dialog` with custom styles through `slotProps`.

## Tech Stack

React 19, TypeScript, Redux Toolkit, MUI, React Icons, Vite.

## Getting Started

```bash
git clone https://github.com/RkyErtm/paper-todo.git
cd paper-todo
npm install
npm run dev
```

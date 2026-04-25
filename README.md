# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

React Hooks:

    UseState:
        Allows the functional component to update the state.
        when called return array with two value [current state value and a function to update the state value(function often named as setSomething())].
        const [count,setCount] = useState();

    UseEffect:
        Accepts two arguments, first callback function and array.
        Run Initially after reload and run once if array is empty else run for every update if the variable is passed in the array  
        Memory cleaning is done with the help of return inside the callback function and set to null or default value.

    useRef:
        Return current value as a object and persists the value accross the re-renders.
        Primarly used to manipulate the DOM elements.

    useMemo:
        Used for Performance Optimization.Syntax similar to useEffect(callback,array).
        It cache the value and reuse the value as long as it in unchanged.
        const number = useMemo(()=>{return functionname(num)},[num]) -> here it returns a value from the function.
        need to call with name.

    useCallback:
        Same as useMemo but it return the function, in that function we can also pass the arguments.
        here need to call as a function call (getItems())

    useContext:
        Used to avoid Props trailing(Passing the value to multiple child component through props).
        steps to implement:
            create a context with the method 'createContext()'.
            encapsulate the base component with createdContext variable name .Provider with value you to use in child component
            In where you need the use the value get from the useContext().

    useReducer:
        Alternate to useState, used to manage complex state logics with the help of reducer function.
        useReducer(reducer, initialState) accepts two argument reducer function and initial state values.
        Returns state and dispatch method. When we call the dispatch method it call the reducer function and execute the logic inside it.
        Reducer function that takes the current state and an action, returning the new state based on the action type. 

    useLayoutEffect:
        Same as useEffect but it run while rendering the content whereas useEffect runs after rendering.
        It runs syncronously.

    



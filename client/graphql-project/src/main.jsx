import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './App.jsx';
import { store } from './app/store.js';
import { Provider } from 'react-redux';
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx';
import Employee from './components/employee/Employee.jsx';
import EmployeeForm from './components/employee/EmployeeForm.jsx';
import Login from './components/login/Login.jsx';

const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:8000/graphql" }),
  cache: new InMemoryCache(),
});

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Employee/>}/>
      <Route path='add-employee' element={<EmployeeForm/>}/>
      <Route path='login' element={<Login/>}/>

    </Route>
  )
)


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
      <ApolloProvider client={client}>
          <RouterProvider router={router}/>
      </ApolloProvider>
  </Provider>,
)

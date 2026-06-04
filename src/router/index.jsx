import { createBrowserRouter } from 'react-router-dom'

// Layouts
import RootLayout from '@/layouts/RootLayout'

// Pages
import Home from '@/pages/Home'
import About from '@/pages/About'
import Pricing from '@/pages/Pricing'
import FAQ from '@/pages/FAQ'
import Contact from '@/pages/Contact'
import SignIn from '@/pages/SignIn'
import SignUp from '@/pages/SignUp'
import ForgotPassword from '@/pages/ForgotPassword'
import NotFound from '@/pages/NotFound'
import FlightSearchResultPage from '@/pages/FlightSearchResultPage'
import FlightDetailsPage from '@/pages/FlightDetailsPage'
import EditFlightSearchPage from '@/pages/EditFlightSearchPage'
import SelectedFlightsPage from '@/pages/SelectedFlightsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      // Add more routes here as pages are created
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'pricing',
        element: <Pricing />,
      },
      {
        path: 'faq',
        element: <FAQ />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'flight-search',
        element: <FlightSearchResultPage />,
      },
      {
        path: 'edit-flight-search',
        element: <EditFlightSearchPage />,
      },
      {
        path: 'flight-details',
        element: <FlightDetailsPage />,
      },
      {
        path: 'selected-flight',
        element: <SelectedFlightsPage />,
      },

      // {
      //   path: 'dashboard',
      //   element: <Dashboard />,
      // },
    ],
    errorElement: <NotFound />,
  },
  {
    path: 'signin',
    element: <SignIn />,
  },
  {
    path: 'signup',
    element: <SignUp />,
  },
  {
    path: 'forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
])

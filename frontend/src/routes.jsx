import Challenges from "./pages/Challenges";
import Challenge from "./pages/Challenge";
import { createBrowserRouter } from "react-router-dom";
import UserLeaderBoardPage from "./pages/UserLeaderBoardPage";
import AuthenticationMiddleware from "./middleware/AuthenticationMiddleware";
import UserSubmissionsList from "./components/UserSubmissionsList";

export const routes = createBrowserRouter([
    {
        path: "/challenges",

        element: (
            <AuthenticationMiddleware>
                <Challenges />
            </AuthenticationMiddleware>
        ),
    },
    {
        path: "/challenges/:challengeId",
        element: (
            <AuthenticationMiddleware>
                <Challenge />
            </AuthenticationMiddleware>
        ),
    },
    {
        path: "*",
        element: <Challenges is404={true} />,
    },
    {
        path: "/",
        element: <UserLeaderBoardPage />,
    },
    {
        path: "/submissions",
        element: (
            <AuthenticationMiddleware>
                <UserSubmissionsList />
            </AuthenticationMiddleware>
        ),
    },
]);

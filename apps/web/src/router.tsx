import { createBrowserRouter, redirect } from "react-router";
import LandingPage from "./features/landing/pages/LandingPage";
import SignUpPage from "./features/auth/pages/SignUpPage";
import SignInPage from "./features/auth/pages/SignInPage";
import ForgotPassword from "./features/auth/pages/ForgotPasswordPage";
import UpdatePasswordPage from "./features/auth/pages/UpdatePasswordPage";
import LayoutPage from "./shared/components/LayoutPage";
import DiscoverPage from "./features/discover/pages/DiscoverPage";
import { getAuthCookie } from "./features/auth/utils/cookie";
import DetailGroupPage from "./features/discover/pages/DetailGroupPage";
import SuccessPaymentPage from "./features/transactions/pages/SuccessPaymentPage";
import ChatPage from "./features/chat/pages/ChatPage";
import SettingPage from "./features/setting/pages/SettingPage";
import AccountPage from "./features/setting/pages/AccountPage";
import GroupsPage from "./features/setting/pages/GroupsPage";
import GroupDetailPage from "./features/setting/pages/GroupDetailPage";
import CreateGroupPage from "./features/setting/pages/CreateGroupPage";
import { getGroup } from "./features/setting/api/getGroup";
import RevenuePage from "./features/revenue/pages/RevenuePage";
import WithdrawPage from "./features/revenue/pages/WithdrawPage";
import HistoryWithdrawPage from "./features/revenue/pages/HistoryWithdrawPage";
import AdminHistoryWithdrawPage from "./features/admin/pages/AdminHistoryWithdrawPage";
import ApprovalPage from "./features/admin/pages/ApprovalPage";
import LayoutAdmin from "./shared/components/LayoutAdmin";

const router = createBrowserRouter([
   {
      path: "/",
      element: <LandingPage />,
   },
   {
      path: "/sign-up",
      loader: () => {
         const auth = getAuthCookie();
         if (auth) {
            if (auth.role === "ADMIN") {
               throw redirect("/admin");
            }
            throw redirect("/home/discover");
         }
         return true;
      },
      element: <SignUpPage />,
   },
   {
      path: "/sign-in",
      loader: () => {
         const auth = getAuthCookie();
         if (auth) {
            if (auth.role === "ADMIN") {
               throw redirect("/admin");
            }
            throw redirect("/home/discover");
         }
         return true;
      },
      element: <SignInPage />,
   },
   {
      path: "/forgot-password",
      loader: () => {
         const auth = getAuthCookie();
         if (auth) {
            if (auth.role === "ADMIN") {
               throw redirect("/admin");
            }
            throw redirect("/home/discover");
         }
         return true;
      },
      element: <ForgotPassword />,
   },
   {
      path: "/reset-password/:token",
      loader: () => {
         const auth = getAuthCookie();
         if (auth) {
            if (auth.role === "ADMIN") {
               throw redirect("/admin");
            }
            throw redirect("/home/discover");
         }
         return true;
      },
      element: <UpdatePasswordPage />,
   },
   {
      path: "/success-payment",
      element: <SuccessPaymentPage />
   },
   {
      path: "/home/chat",
      loader: () => {
         const auth = getAuthCookie();
         if (!auth) {
            throw redirect("/sign-in");
         }
         return true;
      },
      element: <ChatPage />,
   },
   {
      path: "/home",
      loader: () => {
         const auth = getAuthCookie();
         if (!auth) {
            throw redirect("/sign-in");
         }
         return true;
      },
      element: <LayoutPage />,
      children: [
         {
            path: "/home/discover",
            element: <DiscoverPage />,
         },
         {
            path: "/home/discover/group/:groupId",
            element: <DetailGroupPage />,
         },

      ],
   },
   {
      path: "/home/setting",
      loader: () => {
         const auth = getAuthCookie();

         if (!auth) {
            throw redirect("/sign-in")
         }

         return auth
      },
      children: [
         {
            index: true,
            element: <SettingPage />
         },
         {
            path: "/home/setting/account",
            element: <AccountPage />
         },
         {
            path: "/home/setting/groups",
            element: <GroupsPage />
         },
         {
            path: "/home/setting/groups/:id",
            element: <GroupDetailPage />
         },
         {
            path: "/home/setting/create-group",
            element: <CreateGroupPage />
         },
         {
            path: "/home/setting/groups/edit/:id",
            loader: async ({ params }) => {
               const group = await getGroup(params?.id ?? "")

               return group.data
            },
            element: <CreateGroupPage />
         }
      ]
   },
   {
      path: "/home/revenue",
      loader: () => {
         const auth = getAuthCookie();
         console.log("auth", auth)
         if (!auth) {
            throw redirect("/sign-in")
         }

         return auth
      },
      children: [
         {
            index: true,
            element: <RevenuePage />
         },
         {
            path: "/home/revenue/withdraw",
            element: <WithdrawPage />
         },
         {
            path: "/home/revenue/payout",
            element: <HistoryWithdrawPage />
         }
      ]
   },
   {
      path: "/admin",
      loader: async () => {
         const auth = getAuthCookie();

         if (!auth) {
            throw redirect("/sign-in")
         }

         if (auth.role !== "ADMIN") {
            throw redirect("/home/discover")
         }

         return true
      },
      element: <LayoutAdmin />,
      children: [
         {
            index: true,
            element: <AdminHistoryWithdrawPage />
         },
         {
            path: "/admin/approve/:id",
            element: <ApprovalPage />
         }
      ]
   }
]);

export default router;

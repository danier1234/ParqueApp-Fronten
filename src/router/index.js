import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/parking-map',
      name: 'parking-map',
      component: () => import('@/components/ParkingMap.vue'),
    },
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/shared/HomePage.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/shared/LoginPage.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/client/ClientRegister.vue'),
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/views/shared/ForgotPassword.vue'),
    },
    {
      path: '/verification',
      name: 'verification',
      component: () => import('@/views/shared/VerificationPage.vue'),
    },
    {
      path: '/reset-password',
      name: 'reset-password',
      component: () => import('@/views/shared/ResetPassword.vue'),
    },
    {
      path: '/user-info',
      name: 'user-info',
      component: () => import('@/views/shared/UserInfo.vue'),
    },
    {
      path: '/update-user-info',
      name: 'update-user-info',
      component: () => import('@/views/shared/UpdateUserInfo.vue'),
    },
    {
      path: '/admin-register',
      name: 'admin-register',
      component: () => import('@/views/root/AdminRegister.vue'),
    },
    {
      path: '/operator-register',
      name: 'operator-register',
      component: () => import('@/views/admin/OperatorRegister.vue'),
    },
    {
      path: '/parking-register',
      name: 'parking-register',
      component: () => import('@/views/admin/ParkingRegister.vue'),
    },
    {
      path: '/create-parking-map',
      name: 'create-parking-map',
      component: () => import('@/views/admin/CreateParkingMap.vue'),
    },
    {
      path: '/reservations',
      name: 'reservations',
      component: () => import('@/views/admin/Reservations.vue'),
    },
    {
      path: '/employee-management',
      name: 'employee-management',
      component: () => import('@/views/admin/EmployeeManagement.vue'),
    },
    {
      path: '/client-home',
      name: 'client-home',
      component: () => import('@/views/client/ClientHome.vue'),
    },
    {
      path: '/reservation-history',
      name: 'reservation-history',
      component: () => import('@/views/client/ReservationHistory.vue'),
    },
    {
      path: '/details/:id',
      name: 'details',
      component: () => import('@/views/client/Details.vue'),
    },
    {
      path: '/map-directions',
      name: 'map-directions',
      component: () => import('@/views/shared/MapDirections.vue'),
    },
    {
      path: '/proof-payment',
      name: 'proof-payment',
      component: () => import('@/views/client/ProofPayment.vue'),
    },
    {
      path: '/parking-details/:id',
      name: 'parking-details',
      component: () => import('@/views/client/ParkingDetails.vue'),
    },
    {
      path: '/reservation-details/:id/:slot?',
      name: 'reservation-details',
      component: () => import('@/views/client/reservationdetails.vue'),
    },
    {
      path: '/parking-management',
      name: 'parking-management',
      component: () => import('@/views/admin/ParkingManagement.vue'),
    },
    {
      path: '/admin-home',
      name: 'admin-home',
      component: () => import('@/views/admin/AdminHome.vue'),
    },
    {
      path: '/parking-preview',
      name: 'parking-preview',
      component: () => import('@/views/admin/ParkingPreview.vue'),
    },
    {
      path: '/booking-view/:id',
      name: 'booking-view',
      component: () => import('@/views/client/BookingView.vue'),
    },
    {
      path: '/availability-map/:id',
      name: 'availability-map',
      component: () => import('@/views/client/AvailabilityMap.vue'),
    },
    {
      path: '/choose-space/:id',
      name: 'choose-space',
      component: () => import('@/views/client/Choose_Space.vue'),
    },
    {
      path: '/your-vehicles',
      name: 'your-vehicles',
      component: () => import('@/views/client/Your_Vehicles.vue'),
    },
    {
      path: '/payment-methods/:id/:slot?',
      name: 'payment-methods',
      component: () => import('@/views/client/PaymentMethods.vue'),
    },
    {
      path: '/map-management',
      name: 'map-management',
      component: () => import('@/views/admin/MapManagement.vue'),
    },
    {
      path: '/parking-info',
      name: 'parking-info',
      component: () => import('@/views/admin/ParkingInfo.vue'),
    },
    {
      path: '/update-space-status',
      name: 'update-space-status',
      component: () => import('@/views/admin/UpdateSpaceStatus.vue'),
    },
    {
      path: '/update-parking-map',
      name: 'update-parking-map',
      component: () => import('@/views/admin/UpdateParkingMap.vue'),
    },
    {
      path: '/update-parking-info',
      name: 'update-parking-info',
      component: () => import('@/views/admin/UpdateParkingInfo.vue'),
    },
    {
      path: '/operator-home',
      name: 'operator-home',
      component: () => import('@/views/operator/OperatorHome.vue'),
    },
    {
      path: '/register-ocupation',
      name: 'register-ocupation',
      component: () => import('@/views/operator/RegisterOcupation.vue'),
    },
    {
      path: '/scan-qr',
      name: 'scan-qr',
      component: () => import('@/views/operator/ScanQR.vue'),
    },
  ],
});


// Desactivar en Desarrollo & Activar en Producción
// // Protección de rutas
router.beforeEach((to, from) => {
    const isAuthenticated = !!localStorage.getItem('accessToken');

    if (!isAuthenticated && to.path !== '/' && to.path !== '/login' && to.path !== '/register' && to.path !== '/forgot-password' && to.path !== '/verification' && to.path !== '/reset-password' && to.path !== '/admin-register') {
        return { path: '/login' }; // Redirigir
    }
    // Si está autenticado o es una ruta pública, continuar
});


export default router

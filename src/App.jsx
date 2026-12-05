import { lazy, Suspense } from 'react';
import { PageLoader } from './shared/ui/PageLoader.jsx';
import './apps/connect-four/ConnectFour.css';

const ConnectFourApp = lazy(() =>
    import('./apps/connect-four/ConnectFourApp.jsx').then((module) => ({
        default: module.ConnectFourApp,
    }))
);

export default function App() {
    return (
        <Suspense fallback={<PageLoader label="Loading Connect Four..." />}>
            <ConnectFourApp />
        </Suspense>
    );
}
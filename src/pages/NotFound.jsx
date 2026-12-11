import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <PageTransition>
      <SEO
        title="Page Not Found | 404 Error MPC International Public School"
        description="The page you are looking for does not exist on MPC International Public School website. Please return to our homepage or contact support for help navigating our site."
        keywords="404 error, page not found, MPC International Public School website"
      />
      <div className="min-h-[70vh] flex items-center justify-center bg-bsa-warmwhite py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-6 bg-white p-10 rounded-3xl shadow-bsa-card border border-bsa-navy/10">
          <div className="w-24 h-24 rounded-full bg-bsa-yellow/20 text-bsa-navy font-black text-4xl flex items-center justify-center mx-auto border-2 border-bsa-yellow">
            404
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-bsa-navy font-heading">Page Not Found</h1>
            <h2 className="text-sm font-bold text-bsa-green font-heading">Looking for Something Else?</h2>
            <h2 className="text-xs font-bold text-bsa-navy font-heading">Popular Campus Links</h2>
            <h3 className="text-xs font-semibold text-bsa-muted font-heading">Need Further Assistance?</h3>
            <h3 className="text-xs font-semibold text-bsa-muted font-heading">Return to Homepage</h3>
            <p className="text-xs text-bsa-muted leading-relaxed font-medium pt-2">
              The page you are searching for does not exist or has been moved. Return to our homepage to explore MPC International Public School.
            </p>
          </div>

          <div className="pt-2">
            <Link to="/">
              <Button variant="primary" size="md" icon={Home} className="w-full">
                Back To Homepage
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default NotFound;

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, BookOpen, Award, CheckSquare, ExternalLink, ChevronLeft, Share2, Users, Building, FileText } from 'lucide-react';
import { useJobsStore, Job } from '../store/jobsStore';

const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { jobs, fetchJobs } = useJobsStore();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadJob = async () => {
      if (jobs.length === 0) {
        await fetchJobs();
      }
      
      const foundJob = jobs.find(j => j.id === id);
      setJob(foundJob || null);
      setLoading(false);
    };
    
    loadJob();
  }, [id, jobs, fetchJobs]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job?.title,
        text: `Check out this job: ${job?.title} at ${job?.organization}`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-2 text-neutral-600">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="card p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Job Not Found</h2>
          <p className="text-neutral-600 mb-6">The job listing you're looking for doesn't exist or has been removed.</p>
          <Link to="/jobs" className="btn btn-primary">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link to="/jobs" className="text-neutral-600 hover:text-primary flex items-center text-sm">
          <ChevronLeft size={16} className="mr-1" /> Back to Job Listings
        </Link>
      </div>
      
      <div className="card mb-6">
        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mr-3">
                  {job.title}
                </h1>
                {job.isNew && (
                  <span className="bg-accent-light text-accent px-2 py-1 text-xs font-medium rounded">
                    New
                  </span>
                )}
              </div>
              <p className="text-lg text-neutral-700">{job.organization}</p>
            </div>
            
            <button
              onClick={handleShare}
              className="btn btn-share text-sm"
              aria-label="Share job"
            >
              <Share2 size={16} className="mr-2" /> Share
            </button>
          </div>
          
          {/* Comprehensive Job Information Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
            <div className="bg-primary text-white px-6 py-4">
              <h2 className="text-xl font-semibold flex items-center">
                <FileText size={20} className="mr-2" />
                Job Details Overview
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700 w-1/3">
                      <div className="flex items-center">
                        <Building size={16} className="mr-2 text-primary" />
                        Organization Name
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{job.organization}</td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <Users size={16} className="mr-2 text-primary" />
                        Total Vacancies
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                        {job.totalPosts || 'Not specified'}
                      </span>
                    </td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-2 text-primary" />
                        Job Location
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{job.location}</td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2 text-primary" />
                        Posted Date
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {new Date(job.postedDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <Clock size={16} className="mr-2 text-primary" />
                        Last Date to Apply
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
                        {new Date(job.lastDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <Award size={16} className="mr-2 text-primary" />
                        Job Category
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <span className="bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                        {job.category}
                      </span>
                    </td>
                  </tr>
                  
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <BookOpen size={16} className="mr-2 text-primary" />
                        Application Mode
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                        Online
                      </span>
                    </td>
                  </tr>
                  
                  <tr>
                    <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">
                      <div className="flex items-center">
                        <ExternalLink size={16} className="mr-2 text-primary" />
                        Official Website
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <a 
                        href={job.applyLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-dark font-medium underline"
                      >
                        Visit Official Website
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Eligibility Criteria Section */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
            <div className="bg-accent text-white px-6 py-4">
              <h2 className="text-xl font-semibold flex items-center">
                <CheckSquare size={20} className="mr-2" />
                Eligibility Criteria
              </h2>
            </div>
            <div className="p-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      <strong>Important:</strong> Please read the complete eligibility criteria before applying.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {job.eligibility}
              </p>
            </div>
          </div>
          
          {/* Job Description Section */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
            <div className="bg-primary text-white px-6 py-4">
              <h2 className="text-xl font-semibold flex items-center">
                <FileText size={20} className="mr-2" />
                Job Description
              </h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>
          </div>
          
          {/* Tags Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">Related Tags</h3>
            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href={job.applyLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary w-full sm:w-auto flex-1 text-center"
            >
              Apply Now <ExternalLink size={16} className="ml-2" />
            </a>
            <button className="btn btn-save-later w-full sm:w-auto flex-1">Save for Later</button>
          </div>
        </div>
      </div>
      
      {/* Related Links Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <BookOpen size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Syllabus</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Check the detailed syllabus for this exam to prepare effectively.
          </p>
          <Link to="/syllabus" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Syllabus <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
        
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <Award size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Answer Keys</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Access answer keys after the exam to evaluate your performance.
          </p>
          <Link to="/answer-keys" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Answer Keys <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
        
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <CheckSquare size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Results</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Check results once they are declared to know your selection status.
          </p>
          <Link to="/results" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Results <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
      </div>
      
      <div className="text-center mt-8">
        <p className="text-neutral-600 mb-3">
          Looking for more opportunities? Browse more job listings.
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Explore More Jobs
        </Link>
      </div>
    </div>
  );
};

export default JobDetailPage;
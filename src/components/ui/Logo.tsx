import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-royal-blue dark:text-white';

  return (
    <a href="#" className="flex items-center group">
      <div className="relative mr-3">
        {/* Main logo container */}
        <div className="w-12 h-12 bg-royal-blue rounded-xl flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-lg">
          
          {/* Enhanced Architectural Design */}
          <div className="relative w-full h-full flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" className="text-white">
              <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                {/* Main building structure with depth */}
                <path d="M4 24h24v-10L16 6 4 14v10z"/>
                
                {/* Roof with architectural detail */}
                <path d="M2 14l14-12 14 12"/>
                <path d="M6 14l10-8.5 10 8.5"/>
                
                {/* Structural framework */}
                <line x1="16" y1="6" x2="16" y2="14"/>
                <line x1="12" y1="10" x2="12" y2="14"/>
                <line x1="20" y1="10" x2="20" y2="14"/>
                
                {/* Floor divisions */}
                <line x1="6" y1="18" x2="26" y2="18"/>
                <line x1="8" y1="16" x2="24" y2="16"/>
                
                {/* Foundation and base */}
                <line x1="2" y1="26" x2="30" y2="26" strokeWidth="2"/>
                <line x1="4" y1="25" x2="28" y2="25" strokeWidth="1"/>
                
                {/* Architectural details - door */}
                <rect x="14.5" y="18" width="3" height="6"/>
                <circle cx="16.8" cy="21" r="0.3" fill="currentColor"/>
                
                {/* Windows with frames */}
                <rect x="8" y="16" width="2.5" height="2"/>
                <line x1="9.25" y1="16" x2="9.25" y2="18"/>
                <line x1="8" y1="17" x2="10.5" y2="17"/>
                
                <rect x="21" y="16" width="2.5" height="2"/>
                <line x1="22.25" y1="16" x2="22.25" y2="18"/>
                <line x1="21" y1="17" x2="23.5" y2="17"/>
                
                {/* Upper level windows */}
                <rect x="10" y="12" width="2" height="1.5"/>
                <rect x="20" y="12" width="2" height="1.5"/>
                
                {/* Decorative architectural elements */}
                <path d="M12 6l4-3 4 3"/>
                <circle cx="16" cy="4" r="0.8" fill="none"/>
              </g>
            </svg>
          </div>
          
          {/* Enhanced gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-blue-400/10 to-transparent"></div>
        </div>
        
        {/* Professional accent elements */}
        <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-white dark:border-gray-900 shadow-sm"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-royal-blue/30 rounded-full"></div>
      </div>
      
      <div className={`font-outfit ${textColor} group-hover:text-royal-blue/80 dark:group-hover:text-white/80 transition-colors duration-300`}>
        <div className="text-xl font-bold leading-none tracking-tight">A&M</div>
        <div className="text-xs font-medium leading-none mt-0.5 tracking-wider opacity-90">DESIGN STUDIO</div>
      </div>
    </a>
  );
};

export default Logo;
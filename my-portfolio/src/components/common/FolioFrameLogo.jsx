const FolioFrameLogo = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
      <g clipPath="url(#clip0_105_2)">
        <path d="M25 15H75C80.5228 15 85 19.4772 85 25V75C85 80.5228 80.5228 85 75 85H25C19.4772 85 15 80.5228 15 75V25C15 19.4772 19.4772 15 25 15Z" className="text-gray-200 dark:text-gray-800" fill="currentColor"/>
        <path d="M25 15H75C80.5228 15 85 19.4772 85 25V75C85 80.5228 80.5228 85 75 85H25C19.4772 85 15 80.5228 15 75V25C15 19.4772 19.4772 15 25 15Z" stroke="url(#paint0_linear_105_2)" strokeWidth="10"/>
        <path d="M15 40H58.5C61.8137 40 64.5 42.6863 64.5 46V85" stroke="url(#paint1_linear_105_2)" strokeWidth="10"/>
      </g>
      <defs>
        <linearGradient id="paint0_linear_105_2" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop className="text-purple-500" stopColor="currentColor"/>
          <stop offset="1" className="text-indigo-500" stopColor="currentColor"/>
        </linearGradient>
        <linearGradient id="paint1_linear_105_2" x1="64.5" y1="40" x2="35.5" y2="81" gradientUnits="userSpaceOnUse">
          <stop className="text-purple-400" stopColor="currentColor"/>
          <stop offset="1" className="text-indigo-400" stopColor="currentColor"/>
        </linearGradient>
        <clipPath id="clip0_105_2"><rect width="100" height="100" fill="white"/></clipPath>
      </defs>
    </svg>
);

export default FolioFrameLogo;
document.addEventListener('DOMContentLoaded', () => {
    const courseGrid = document.querySelector('.course-grid');
    const header = document.getElementById("myHeader");
    const sticky = header.offsetTop;

    const courses = [
        {
            title: 'Bảo mật_22BITV02_100107471604',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 0,
            color: 'blue'
        },
        {
            title: 'Cấu trúc dữ liệu và giải...',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 0,
            color: 'blue'
        },
        {
            title: 'Chủ nghĩa xã hội khoa học_22BAFV01_100107626004',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 11,
            color: 'gray'
        },
        {
            title: 'Công nghệ đám mây_22BITV02_100107463602',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 0,
            color: 'gray'
        },
        {
            title: 'Công nghệ phần mềm_22BITV04_100107627004',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 0,
            color: 'blue'
        },
        {
            title: 'Công nghệ phần mềm_23BITV03_100107627003',
            institute: 'Viện Đào tạo Quốc tế NTT',
            completion: 50,
            color: 'gray'
        }
    ];

    /**
     * Hàm tạo thẻ khóa học dựa trên dữ liệu.
     * @param {object} course - Đối tượng khóa học chứa thông tin.
     * @returns {HTMLElement} - Phần tử HTML của thẻ khóa học.
     */
    function createCourseCard(course) {
        const card = document.createElement('div');
        card.className = 'course-card';

        const cardImage = document.createElement('div');
        cardImage.className = `course-card-image ${course.color}`;

        const cardContent = document.createElement('div');
        cardContent.className = 'course-card-content';

        const title = document.createElement('h3');
        title.textContent = course.title;

        const institute = document.createElement('p');
        institute.textContent = `[VDTQTNTT] ${course.institute}`;

        cardContent.appendChild(title);
        cardContent.appendChild(institute);

        if (course.completion > 0) {
            const completionInfo = document.createElement('div');
            completionInfo.className = 'completion-info';

            const completionText = document.createElement('span');
            completionText.textContent = `${course.completion}% complete`;
            completionInfo.appendChild(completionText);
            
            const completionBar = document.createElement('div');
            completionBar.className = 'completion-bar';
            
            const progressBar = document.createElement('div');
            progressBar.className = 'completion-progress';
            progressBar.style.width = `${course.completion}%`;
            completionBar.appendChild(progressBar);
            completionInfo.appendChild(completionBar);

            cardContent.appendChild(completionInfo);
        } else {
            const completionText = document.createElement('p');
            completionText.textContent = `0% complete`;
            cardContent.appendChild(completionText);
        }

        card.appendChild(cardImage);
        card.appendChild(cardContent);

        return card;
    }

    // Thêm tất cả các khóa học vào lưới
    courses.forEach(course => {
        const card = createCourseCard(course);
        courseGrid.appendChild(card);
    });

    /**
     * Hàm xử lý hiệu ứng "sticky" cho thanh header khi cuộn.
     */
    window.onscroll = function() {
        if (window.pageYOffset > sticky) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    };
});
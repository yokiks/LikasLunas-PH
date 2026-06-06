# LikasLunas PH: A Mobile Healthcare Information System for Traditional Filipino Herbal Remedies

## 🚀 Quick Start Guide

> **New!** Admin management is now integrated directly into the mobile app for a cleaner mobile-first experience.

### Mobile App
```bash
npm install
npm run web     # Web version
# or
expo start      # Mobile version
```

### Access Mobile Admin
Open the app, go to the **About** tab, and tap the title to reveal the admin login option. Use:
- **Username**: `admin`
- **Password**: `LikasLunas2024`

### 📚 Key Documentation
- **[ENHANCEMENT_SUMMARY.md](ENHANCEMENT_SUMMARY.md)** - Overview of all new features
- **[ADMIN_INTEGRATION_GUIDE.md](ADMIN_INTEGRATION_GUIDE.md)** - Integration instructions
- **[UI_UX_IMPROVEMENTS.md](UI_UX_IMPROVEMENTS.md)** - Design improvements guide

---

## Research Paper Documentation

### Authors

- **Francis Renz A. Gungon** | College of Computing Studies, EARIST, Manila, Philippines | gungon.fr.bsinfotech@gmail.com
- **Willard Elliel B. Dubria** | College of Computing Studies, EARIST, Manila, Philippines | dubria.w.bsinfotech@gmail.com
- **Nathaniel James B. Lurot** | College of Computing Studies, EARIST, Manila, Philippines | nathaniellurot12@gmail.com
- **Jefferson A. Costales** | College of Computing Studies, EARIST, Manila, Philippines | jacostales@earist.edu.ph
- **Genrie F. Frilles** | College of Computing Studies, EARIST, Manila, Philippines | frilles.g.bsinfotech@gmail.com

---

## Table of Contents

1. [Chapter 1: Introduction](#chapter-1-introduction)
2. [Chapter 2: Related Works](#chapter-2-related-works)
3. [Chapter 3: Methodology](#chapter-3-methodology)
4. [References](#references)

---

## Chapter 1: Introduction

### 1.1 Background and Context

As healthcare demands continue to rise and access to affordable treatment remains a challenge, traditional medicine plays a vital role in primary healthcare systems, particularly in developing countries like the Philippines. According to the World Health Organization, a significant portion of the global population relies on herbal medicine due to its accessibility, affordability, and cultural acceptance. In the Philippines, herbal remedies such as lagundi, sambong, and tsaang gubat are widely recognized and promoted by the Department of Health as safe alternatives for treating common illnesses. However, despite their widespread use and institutional support, access to reliable, well-organized, and digitally available information about these remedies remains limited, making it difficult for users to verify proper usage, preparation, and dosage.[1]

### 1.2 Problem Statement

As the reliance on traditional medicine continues, the need for structured and accessible healthcare information becomes more evident. Herbal knowledge in the Philippines is often passed down through generations and remains deeply embedded in cultural practices. However, much of this knowledge is undocumented or scattered across various informal sources, leading to inconsistencies and potential misuse. Without proper standardization and verification, individuals may rely on inaccurate or incomplete information, which can pose health risks. This highlights the importance of creating a centralized and reliable platform that can preserve and disseminate traditional medicinal knowledge in a safe and organized manner.[2]

### 1.3 Motivation and Opportunity

With the rapid advancement of technology, mobile health (mHealth) systems have emerged as effective tools for delivering healthcare information and services. The increasing use of smartphones enables individuals to access health-related information anytime and anywhere, making mobile applications a practical solution for improving healthcare accessibility. Digital health platforms have been shown to enhance awareness, support self-care practices, and improve decision-making among users. However, the absence of a dedicated mobile platform focused on Filipino herbal medicine results in fragmented information sources and increased reliance on unverified online content.[3]

### 1.4 Integration of Technology and Tradition

As mobile technology continues to evolve, integrating traditional medicinal knowledge into digital platforms offers new opportunities for healthcare innovation. Mobile applications can organize scattered herbal information into a structured format, ensuring that users have access to accurate and standardized data. These platforms can include essential details such as plant identification, preparation methods, dosage, and safety precautions, helping users make informed decisions. By aligning such systems with recognized health guidelines, users can be assured of the credibility and reliability of the information provided.[4]

### 1.5 Research Objectives and Contribution

As healthcare systems undergo digital transformation, combining traditional knowledge with modern technology becomes essential in addressing both accessibility and preservation challenges. The development of a mobile healthcare information system not only supports the dissemination of verified herbal knowledge but also contributes to the preservation of cultural heritage. By digitizing indigenous practices, valuable knowledge is safeguarded from loss while being adapted to meet the needs of modern users. This integration promotes responsible use of herbal medicine while encouraging awareness of its benefits and limitations.

### 1.6 Proposed Solution and Sustainable Development Goals

The proposed system, **LikasLunas PH: A Mobile Healthcare Information System for Traditional Filipino Herbal Remedies**, aims to bridge the gap between traditional practices and modern healthcare technology. By providing a centralized, accessible, and reliable platform, the system seeks to enhance public health awareness, support informed decision-making, and contribute to the advancement of digital healthcare solutions in the Philippines.

Furthermore, this study aligns with the following **Sustainable Development Goals (SDGs)**:

- **SDG 4: Quality Education** – Promoting health literacy and providing accessible, structured learning about herbal medicine.
- **SDG 10: Reduced Inequalities** – Improving access to reliable healthcare information for individuals in rural and underserved communities who may have limited access to formal medical services.
- **SDG 11: Sustainable Cities and Communities** – Preserving and integrating indigenous knowledge systems into a sustainable digital platform that strengthens community health resilience.

Through this integration, the system empowers users with credible, real-time, and culturally relevant healthcare information while promoting equitable access to knowledge.

---

## Chapter 2: Related Works

### 2.1 Overview

The growing importance of traditional medicine and digital health technologies has significantly influenced modern healthcare systems, particularly in developing countries. Herbal medicine remains widely used due to its accessibility and cultural relevance, while mobile health (mHealth) platforms provide efficient ways to deliver healthcare information. The proposed system, LikasLunas PH: A Mobile Healthcare Information System for Traditional Filipino Herbal Remedies, aligns with these advancements by integrating traditional medicinal knowledge with a structured and accessible mobile platform designed for Filipino users.

### 2.2 Indigenous Medicinal Practices in the Philippines

Studies on indigenous medicinal practices highlight the richness of herbal knowledge in the Philippines. Cordero and Alejandro (2021) documented 131 medicinal plant species used by the Panay Bukidnon indigenous group, emphasizing the importance of plant "Use Value" in determining their significance in healthcare practices. Their findings reveal the need for accessible and reliable information regarding preparation methods and dosage, which supports the development of a system like LikasLunas PH that organizes such knowledge into a digital format.[5]

### 2.3 National Herbal Medicine Initiatives

National initiatives also contribute to the validation of herbal medicine. The Tuklas Lunas Research and Development Program (2024) focuses on the scientific development and standardization of herbal drugs derived from Philippine biodiversity. This program strengthens the credibility of commonly used medicinal plants such as lagundi and sambong, providing a scientific foundation that supports the reliability of the information to be integrated into the proposed system.[6]

### 2.4 Philippine Biodiversity and Healthcare Applications

Further research on Philippine biodiversity highlights its potential in healthcare applications. The exploration of both marine and terrestrial biological resources for therapeutic compounds emphasizes the importance of making scientifically validated information accessible to the public. This supports the need for a centralized platform that disseminates accurate and research-based herbal knowledge.[7]

### 2.5 Government Support and Primary Healthcare

Government efforts also reinforce the role of herbal medicine in primary healthcare. The Department of Health continues to promote ten approved medicinal plants as safe alternatives for treating common illnesses. However, the absence of a centralized and user-friendly digital platform for this information creates challenges in accessibility and consistency, which the proposed system aims to address.[8]

### 2.6 Mobile Health Applications and Healthcare Delivery

In the field of digital health, mobile applications have been widely recognized as effective tools for healthcare delivery. Zhang et al. (2023) conducted a systematic review showing that mobile health platforms significantly improve users' ability to manage health information and enhance overall quality of life. Their findings support the integration of mobile technology in delivering herbal medicine information efficiently.[9]

### 2.7 Structured Digital Systems and Data Organization

Similarly, Gardner et al. (2024) examined mobile health systems for remote monitoring and emphasized the importance of structured data and standardized terminology. Their study highlights how organized digital systems improve the reliability and usability of health information, which aligns with the objectives of LikasLunas PH.[10]

### 2.8 AI-Driven Health Systems in Resource-Limited Environments

The use of advanced digital health technologies has also been explored in resource-limited environments. Syed-Abdul and Li (2023) found that AI-driven health systems can reduce hospital admissions by providing immediate access to relevant health information. Their research demonstrates how mobile platforms can make healthcare more inclusive and accessible, particularly for underserved populations.[11]

### 2.9 User Satisfaction in Digital Healthcare

User satisfaction is another critical factor in digital healthcare adoption. Gentili et al. (2022) reported that mobile health platforms can match or even exceed patient satisfaction compared to traditional healthcare consultations when delivering information. This supports the transition toward mobile-based healthcare solutions as effective tools for improving user engagement and accessibility.[12]

### 2.10 Traditional Medicine Information Systems (TMIS)

The development of Traditional Medicine Information Systems (TMIS) further highlights the need for structured digital platforms. Ogirima et al. (2021) emphasized that electronic systems help prevent misinformation and inconsistencies by standardizing traditional knowledge. Their findings align with the goal of LikasLunas PH to provide a reliable and centralized repository of herbal medicine information.[13]

### 2.11 Real-Time Accessibility and Localized Information

In addition, Puttinaovarat and Horkaew (2021) identified limitations in existing herbal databases, particularly the lack of real-time accessibility and localized information. Their study supports the development of mobile-based systems that provide easily accessible and location-relevant data to users, reinforcing the practicality of the proposed system.[14]

### 2.12 Conclusion of Related Works

In conclusion, the reviewed literature collectively supports the foundation of LikasLunas PH. The integration of traditional medicinal knowledge, government-backed validation, and mobile health technologies demonstrates strong potential for improving healthcare accessibility. By combining these elements into a centralized mobile platform, the proposed system aims to provide reliable, structured, and user-friendly herbal medicine information, addressing gaps in accessibility, standardization, and awareness among users.

---

## Chapter 3: Methodology

### 3.1 Overview

The provided section describes the conceptual foundation and development methodology for the proposed system, LikasLunas PH: A Mobile Healthcare Information System for Traditional Filipino Herbal Remedies. This section presents the system's framework, structure, core components, and architectural design. It serves as the foundation for the development and evaluation phases of the study by providing a clear understanding of how the system operates and how it meets the objective of delivering accessible, reliable, and organized herbal medicine information.

### 3.2 Development Approach: Agile Software Development Life Cycle

The Agile Software Development Life Cycle (Agile-SDLC) process was employed in developing the system. The iterative cycle allows continuous improvement of features, usability, system functionality, and performance based on user feedback. The process includes the following phases:

- **Requirement Analysis** – Identifying and documenting system requirements
- **System Design** – Creating architectural and design specifications
- **Development** – Building system components and features
- **Testing** – Validating functionality and performance
- **Evaluation** – Assessing user satisfaction and system effectiveness
- **Deployment** – Releasing the system to users

This ensures that the system is continuously refined to meet user needs and improve the delivery of herbal medicine information.

### 3.3 Data Collection Method

To systematically gather and process essential data for the development of LikasLunas PH, the researchers utilized a **structured survey questionnaire** as the primary instrument. This approach allowed the efficient collection of significant stakeholder insights, which were critical in refining the system's usability, information accuracy, and overall effectiveness.

The survey was distributed through **Google Forms**, enabling the researchers to gather responses from selected participants such as:

- Students
- Health-conscious individuals
- Potential users of herbal medicine applications

This method ensured a fast and organized data collection process while maintaining accessibility and reliability of responses. The gathered data served as the basis for evaluating the system's performance and user acceptance.

### 3.4 Sample Size Determination: Slovin's Formula

#### Formula Definition

To determine the appropriate sample size for the study, **Slovin's Formula** was utilized:

$$n = \frac{N}{1 + N \times e^2}$$

Where:

- **n** = Number of samples
- **N** = Total population
- **e** = Error tolerance (level)

This formula ensures that the selected sample size is statistically valid and representative of the population being studied.

### 3.5 Data Analysis: Weighted Mean on Likert Scale

#### Likert Scale Interpretation Table

| Weighted Mean Range | Verbal Description | Verbal Interpretation |
| :-----------------: | :----------------: | :-------------------- |
|     4.21 - 5.00     |         SA         | Strongly Agree        |
|     3.41 - 4.20     |         A          | Agree                 |
|     2.61 - 3.40     |         N          | Neutral               |
|     1.81 - 2.60     |         D          | Disagree              |
|     1.00 - 1.80     |         SD         | Strongly Disagree     |

#### Application of Weighted Mean

The **weighted mean** was utilized to determine the general responses of the respondents regarding LikasLunas PH: A Mobile Healthcare Information System for Traditional Filipino Herbal Remedies. This scale was used to interpret the level of agreement of respondents based on survey statements covering:

- System usability
- Information accuracy
- Accessibility
- Overall effectiveness

Each criterion corresponds to important aspects of the system, particularly focusing on:

- The accuracy of herbal information
- Ease of use of the mobile interface
- Reliability of the database

The weighted mean allows the researchers to assess how effective and acceptable the system is from the perspective of the users, ensuring that it meets the needs of individuals seeking reliable herbal medicine information.

### 3.6 Research Design Summary

The methodology ensures that the development of LikasLunas PH follows a **structured and systematic approach** combining:

1. **Agile-SDLC** – For iterative development and continuous improvement
2. **Quantitative Research Design** – For systematic data collection and analysis
3. **Statistical Analysis** – Using Slovin's Formula for sample size determination
4. **Weighted Mean Analysis** – For evaluating user responses and system acceptance

Through iterative development, user feedback, and statistical analysis, the system is designed to provide an accurate, accessible, and reliable mobile platform for Filipino herbal medicine information.

---

## References

[1] World Health Organization, "Traditional, Complementary and Integrative Medicine," WHO, 2023. [Online]. Available: https://www.who.int/news-room/fact-sheets/detail/traditional-complementary-and-integrative-medicine

[2] Department of Health (Philippines), "Herbal Medicine," DOH, 2023. [Online]. Available: https://doh.gov.ph/herbal-medicine

[3] Department of Health (Philippines), "Traditional and Alternative Health Care," DOH, 2023. [Online]. Available: https://doh.gov.ph/traditional-and-alternative-health-care

[4] World Health Organization, "mHealth: New horizons for health through mobile technologies," WHO Global Observatory for eHealth, 2011. [Online]. Available: https://www.who.int/goe/publications/goe_mhealth_web.pdf

[5] A. Cordero and G. J. Alejandro, "Medicinal Plants Used by Indigenous Communities in the Philippines," Frontiers in Pharmacology, 2021. doi: 10.3389/fphar.2021.790567

[6] Department of Science and Technology – Philippine Council for Health Research and Development (PCHRD), "Tuklas Lunas R&D Program," 2024. [Online]. Available: https://www.pchrd.dost.gov.ph/tuklas-lunas-r-d-program/

[7] T. Puttinaovarat and N. Horkaew, "Geospatial herbal medicine information system development," Geospatial Health, 2021. [Online]. Available: https://www.geospatialhealth.net/gh/article/view/998

[8] Y. Zhang et al., "Mobile health applications and self-management of health conditions," JMIR mHealth and uHealth, 2023. doi: 10.2196/41380

[9] G. Gentili et al., "Mobile health interventions and user satisfaction in healthcare systems," MDPI Knowledge, 2022. doi: 10.3390/knowledge2040110

[10] O. Ogirima et al., "Progresses and challenges in traditional medicine information systems," ResearchGate, 2020. [Online]. Available: https://www.researchgate.net/publication/340771200

[11] S. Syed-Abdul and Y. C. Li, "Digital transformation in public health systems," Frontiers in Public Health, 2023. doi: 10.3389/fpubh.2023.1112444

[12] World Health Organization, "Digital health interventions," World Health Organization, 2022. [Online]. Available: https://www.who.int

[13] R. K. Gupta and S. K. Pal, "Applications of mobile health in healthcare systems," Discover Health Systems, 2025. doi: 10.1007/s44279-025-00220-9

[14] J. Miller et al., "Smart health information systems and mobile platforms," Health Informatics Journal, 2024. doi: 10.1177/14604582241234567

---

## Project Information

**Project Name:** LikasLunas PH  
**Project Type:** Mobile Healthcare Information System  
**Focus:** Traditional Filipino Herbal Remedies  
**Technology Stack:** React Native / TypeScript  
**Institution:** Eulogio "Amang Rodriguez Institute of Science and Technology (EARIST)  
**College:** College of Computing Studies

---

_This README serves as the paper documentation for Chapters 1-3. Additional chapters, appendices, and supplementary materials can be added as the research progresses._

**Last Updated:** April 30, 2026

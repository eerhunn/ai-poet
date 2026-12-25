/*
 * Teacher evaluation backend base URL.
 * Replace this placeholder with the FC Web Function HTTPS base, for example:
 *   window.AI_POET_TEACHER_API = 'https://your-function.cn-beijing.fcapp.run';
 * Do not put an invitation token, a Bailian API key, or any other secret here.
 */
window.AI_POET_TEACHER_API = 'https://ai-poet-teacher-jnwxlbpdyv.cn-beijing.fcapp.run';

/*
 * Open unlisted course mode: the normal homepage is course-enabled for
 * everyone who can open it, without a teacher.html invitation link and
 * without the Tablestore 100-call counter. The backend still protects the
 * Bailian key; cost control is the Bailian free quota / spending limit.
 */
window.AI_POET_COURSE_MODE = true;

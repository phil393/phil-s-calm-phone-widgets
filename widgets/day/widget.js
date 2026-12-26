// Day: numbers, what they mean, and the next move. Letters: Reenie Beanie by James Grieshaber, SIL Open Font License 1.1, drawn as paths.
const G = {" ":[166,""],"!":[91,"M60,193L-22-85L5-46L-8-5L-12,27L0,41L23,85L10,0ZM17-196L-5-12L-8-1L-10,11L1,13L15,0Z"],"\"":[93,"M81,131L-3-7L-5-1L-9,13L-6,35L3,10L11,1L5-6ZM-35-48L-8-17L-6,4L-5,13L-3,44L2,9L7,4L8-4Z"],"#":[254,"M237,221L-15-40L9-3L1-4L-15-9L-21-62L20,5L4-1L1-6L-28-13L-12-45L-10-20L-9-2L-3,6L12,57L-41-11L-11-37L-9-17L-6,2L-2,8L6,35L-76-24L-18-1L-14,6L5,8L64,13L36,13L9,8L19,62L-36-15L-65-36L-5,12L7,8L56,30L49,16L11,15L7,0L3-7L6-2L31,7L25,47L9,3ZM-35-63L-42-10L-20-65L42,9Z"],"$":[147,"M153,233L-31-75L11-16L0-9L-6-7L-11,12L-28-66L22-26L3-12L-2-13L-9-10L-14-6L-30,3L-23-46L-8-5L-5,8L1,8L17,41L-17,16L-3,11L5,8L6,2L3-4L0-8L13-10L18,38L-24,18L-6,18L3,12L10,15L19,17L21,12L16,1L33,77L12,5ZM-52-102L-25-12L-16-18L-1-12L12-15L4,0L3,5ZM18-57L-1,12L-9,15L-18-34L15-3Z"],"%":[250,"M230,80L-9-34L-18-25L-21-5L-20,9L-4,10L1,9L15,21L8,2L8-6L-11-21L3-7L9,3L14,15L7,22L-14-2L-6,7L8,12L7,3L12-2L8-4ZM1,165L-51-78L-65-125L-35-82L-2-25L-7-7L-9,2L-6,15L10,33L89,183L-41-9L-44,10L-16-15L-13-3L-9,3L-6,8L4,21L14,17L19,8L13-7L-5-10L24-10L18-4L26,4L32,23L40,58L13,1ZM-166-75L-11-7L-3-10Z"],"&":[131,"M111,240L-21-68L-5-2L-5,6L-1,11L10,35L11,21L7,1ZM6-172L-7-9L-47-19L-16-1L-13,9L1,11L6,10L-16,8L-1,7L11,17L22,21L21,14L17,5L4-3L-2-11L-11,0L-10-5L-34-34L8-1L18,10L8-4L-1-10L-15-15L1-7L46,16L7-2ZM-49-107L-11-68L-13-5L-4,7L0,13L14,68L5,6L7-2Z"],"'":[73,"M53,222L-13-46L-3-31L-2-6L-5,0L-6,6L-3,15L6,31L13,33L9,4Z"],"(":[95,"M71,192L11-4L-15-17L-14-26L-16-54L0-25L9-28L11-14L7-2L6,3L3-5L-3-8L-16-4L-14,9L-12,21L-6,28L0,30L7,32L11,28L16,26Z"],")":[114,"M95,92L-5-30L-21-35L-27-19L-23-3L0,12L19,5L17,17L16,34L3,41L-8,32L-10,20L2,6L11,1L14-18L9-32Z"],"+":[129,"M121,101L-18-10L-31-5L1-46L-5-13L-9-2L-3,8L2,14L-4,36L-23-1L-8,7L3,7L24,4L-9,49L2,14L9,1L4-4L13-59L43,4Z"],",":[71,"M53,13L-7-20L-12-19L-13-11L-9,1L-3,5L18,24L6,18L-1,12L-9,15L0,9L8,2L10-6L8-13Z"],"-":[102,"M84,90L-12-11L-34-10L-12,1L-7,11L58,16Z"],".":[56,"M42,26L-6-7L-11-6L-7,4L-3,9L4,10L8,5L10-4Z"],"/":[123,"M100,193L2-8L-47-141L-19-42L-21-30L-3,10L63,178L16,32L4,3Z"],"0":[143,"M130,95L-2-24L-8-18L-12-17L-18-12L-20-6L-15,1L-19,11L-11,16L-5,16L0,21L14,56L7,6L43-2L25-8L17-19ZM-58-80L15,3L13,9L9,12L6,16L1,22L-3,12L-8,10L-14,6L-37-1L-10-35L-1-21L5-17L11-13Z"],"1":[116,"M91,14L-11-9L-10,5L-18,107L-32-20L-3,6L2,8L26,24L15,19L6-2L4-10L9-82Z"],"2":[147,"M124,27L-2-6L-8-3L-16,7L-15,0L-34-23L-14,2L-2,19L65,120L-7,3L-59-19L-5,4L1,4L25,14L37,13L20,3L8-5L3-10L-9-22L-53-93L24,7L14,1L20-5Z"],"3":[147,"M127,136L-3-8L-10-10L-39-24L28-11L13-11L6-20L-6-17L-21-17L-26-11L-23,0L-18,7L-4,9L5,12L17-8L21,1L24,11L12,15L-6,13L-42,15L-6,10L5,9L43,25L5,8L-16,0L-39-11L-8,3L0,9L21,10L39,7L20-4Z"],"4":[158,"M140,78L-7-9L-26-4L-7-4L4-76L-4-12L-7-4L-5,3L-4,12L-3,77L-43,4L-13,7L-4,10L10,20L47,44L3,21L5,3L6-4L4-13L3-68L32,4L7-4ZM-56,18L-2,23L-37-42L39-2Z"],"5":[141,"M160,141L-68-24L-38-17L-8-8L-4-6L31-5L23-10L12-12L2-12L-6-12L-21-12L-20-4L-14,6L-5,15L26,1L15,8L3,6L-18,9L-34,1L-13,7L-5,12L16,23L21,17L7-2L51,19L26,5Z"],"6":[122,"M98,56L-11-30L-22-21L-14,2L-14,13L-7-3L-7,17L3,52L9,44L17,35L15,11L13-2L4-7L-18-19L-12-22L-9-29L-3-24L22,14L16,1L14-12ZM-13-17L-3,9L-7,2L-20-15L-7-14L11-16L6,0L10,8Z"],"7":[156,"M132,129L-24-48L-11-59L-7-10L-8-3L-4,12L2,19L23,79L-79-1L-14,6L-2,11L6,4L57-3L46,8L12-8Z"],"8":[166,"M165,146L-6-12L-14-14L-65-41L18-47L-1-12L-7-12L-11-8L-14-2L-19,4L-13,8L-8,14L1,19L13,21L19,18L-25,47L-1,15L6,12L15,10L23,4L29-4L14-10L2-11L-12-16L-3,3L0,12L-13,7L-25,0L-16-10L-2-12L22-37L56,32L34,25ZM-82-117L-6,25L-8,9L-14-11L-11-18L5-15L12-6L14,3Z"],"9":[160,"M138,136L-22-80L-6-74L-3-5L-8-1L-8,6L-2,8L17,110L-39-13L-25,4L-17,17L-3,27L6,14L9,10L15,8L15,3L18-2L13-6L13-23L0-12L15,20ZM-25-28L-7,22L-19,9L-24-6L-8-7L-4-9L2-14L14-7L28,2Z"],":":[78,"M45,62L8-9L3-16L-8-6L-14,0L-6,8L9,17ZM13,56L-5-7L-11-6L-7,4L-3,9L4,10L8,5L10-4Z"],"?":[157,"M141,173L-4-12L-10-13L-60-55L-6-14L4-18L-6-7L-7,1L-9,20L5,22L62,55L11,14L2,10L-8,11L-14,7L-27,2L-40-5L-7,3L0,8L30,10L41-1L31-15L9-11ZM-50-183L-4-7L-11-2L-11,8L0,9L9,8Z"],"@":[213,"M199,100L-4-12L-13-17L-31-21L-14,1L-22,15L-21-19L-8,2L-6,10L-1,14L10,25L14,23L12,10L8-2L3-6L-24-31L-7-17L1-9L17,34L10-4L7-19L14-11L25,10L26,28ZM-1,72L-34,9L-28-5L-38-22L-35-36L-19-31L-8-27L1-29L9-25L15-16L19-6L24,2L30,11L4-3L-10-13L-29-10L-27,0L-22,10L-14,15L-9,15L-5,36L7,40L23,43L39,38L47,25L19,3L25-4L14-9Z"],"A":[162,"M142-18L-3-11L-10,0L-4,4L-29,91L-47-12L-11-60L-8-5L-7,7L15,122L21,82L6,52L8,12L7-3L8-19L16-125L7-28L13-1L-9-17ZM-62,3L39,12L-12,58L-7,74Z"],"B":[226,"M206,120L-6-24L-23-28L-95-67L-6,0L-3,9L8,13L81,54L22,27L4,16L-21,9L-31-1L-85-28L11-79L7-22L-1-5L-5-3L-14,24L-10,35L-11,68L0,48L11,1L5-3L2-27L3-1L85,74L25,29L5,14L-39-9L-52-23L-55-46L-9-10L-1-7L-13,1L-3,10L9,15L18,18L53,39L60,26L23,5L16,0L11-6L4-7L-3-13L-10-18L-29-33L-76-67L60,20L33,2L34-10L9-8Z"],"C":[209,"M191,92L-7-19L-19-22L-31-25L-29-17L-20-8L-23-2L-15,2L-13,5L-8,9L-7,31L13,44L28,67L25,33L10,1L5-8L-29-44L-22-51L-11-43L1-12L4-6L12-6L16,0L32,9L42,29L34,43L7,0Z"],"D":[179,"M162,120L-5-26L-14-24L-20-23L-32-25L-44-26L-47-19L-38-9L-18,4L0,12L8,10L5-2L1-8L41,9L47,20L38,23L41,39L13,22L4,17L0,9L-6,12L-22,20L-32,16L-40,12L23-135L-2-16L-6-2L-5,9L-20,90L-8,58L-28,0L-23-16L-5,0L-7,3L-1,6L14,16L22,10L22,1L38-8L33-11L32-17L21-15L14-17Z"],"E":[148,"M132,141L-2-6L-20-13L-72-36L-1-11L4-30L18-22L19-6L19,2L20,11L9,13L6-6L-5-18L-15-14L-22-7L-30,3L-18,9L-17,24L-5,22L1,26L-8,5L-2,5L12,12L21,58L-9,3L1,10L16,16L27,15L50,8L5-6L-3-5L-32-10L-24-13L-21-33L-12-39L64,29L18,5Z"],"F":[134,"M142,215L-5-5L-18,0L-34-14L-30-19L-11-12L9-57L62,32L11,2L6-4L-11-12L-64-42L7-47L12-33L-3-6L-7-3L-12,21L-14,60L-16-2L-7,8L3,8L15,10L-10,83L5,3L5-4L38,28L36,17L20,1L10-5Z"],"G":[188,"M176,94L-3-24L-15-25L-23-26L-30-19L-27-4L-23,6L-20,13L-13,22L-4,23L4,32L20,57L45,80L18,21L15,9L12,2L14-3L5-5L0-11L-4-3L-17,3L-12-6L-34-42L-40-92L-8-31L2-24L17-22L27-8L27,7L29,21L14,19L7,22L-1,16L-9,17L-10,5L-8,0L-16-16L-31-10L-10,9L3,9L9,8L36,18L22,2L16-8L12-18Z"],"H":[153,"M133,114L-14-9L9-67L-5-34L-6-3L-5,10L-10,89L-6-1L-40-7L5-90L-3-8L-8,3L-6,19L-6,72L-14,10L2,7L12,6L0,106L4,12L8-3L5-13L0-99L45,4L-10,95L2,14L7,5L7-8L12-105L12-1Z"],"I":[208,"M205,57L-9-11L-76-24L2-15L-3-6L-7,2L-6,16L-72-19L-28-2L-4,10L8,7L92,23L-14,60L-8,72L-57-24L-7,3L-1,7L20,15L39,17L63,12L0-6L-30-9L-10-8L20-135L81,21L6-1Z"],"J":[146,"M127,28L-6-25L-21-9L-20-1L-24,4L-20,8L-12,10L-5,12L9,23L5-1L2-16L10-11L33-12L18,2L11,6L4,8L-2,18L-44,115L-13,47L-40-16L-31-20L-8,6L-1,9L3,6L58,26L82,21L0-4L-5-5L-48-20L48-119Z"],"K":[187,"M182,54L-3-6L-10-3L-44,3L-55,13L-24,13L20-62L-3-21L-5-4L-8,2L-3,32L-17,47L-11,48L-3,68L7,27L6,0L5-10L0-54L8-51L49,91L12,12L8,1L8-6L-1-7L-46-70L-8-19L0-10L10-9L20-7L82-11Z"],"L":[154,"M148,30L-11-9L-67-30L-23-9L-5,4L-16,51L-11,85L2,61L5,19L8,12L6,1L4-8L-9-45L3-66L9-51L12-34L4-3L78,26L9,0Z"],"M":[205,"M208-22L2-16L-13-6L-14,28L-24,90L-12,80L-5-31L-9-21L-10-13L-15-5L-13,5L-16,14L-34,49L9-63L14-45L-4-10L-10-1L-15,38L-15,59L4,57L4,7L8,2L6-4L47-76L10-10L9-2L10,13L9,28L11,92L7,8L9-3L4-12L0-60L7-52L17-72Z"],"N":[189,"M189,16L-6-10L-9,1L-105,92L-43,46L51-145L-2-9L-10-4L-14,28L-49,148L-2,15L4,11L16-3L65-79L84-69L-8,46L-27,82L-21,48L-25,38L-1,11L8,8L7-1L9-12L24-56L37-111Z"],"O":[161,"M144,103L-3-44L-7-20L-13-17L-23-12L-18,1L-16,7L-26,26L-16,37L-1,45L11,43L-3,8L31,17L28-3L11-5L15-14L13-19L11-24ZM-10-41L-8,38L-20,36L-16,10L-20,1L-9-4L-12-26L-4-40L8-36L15-25L19-13L16-1L11,4L14,22Z"],"P":[142,"M125,190L-4-38L-10-30L-32-65L-10-4L33-59L-1-9L-11-5L-43,78L-16,37L-7,33L-1,40L4,16L8,1L4-4L5-56L17-54L28,44L13,28L6,37L-4,24L-12,11L-32-6L-41-20L-16-18L-7,6L-2,9L9,13L21,15L33,12L37,8L13-4L9-10Z"],"Q":[195,"M190,38L-7-17L-21-15L-19-3L-23,7L-23-11L-27,6L-25,24L-20,45L-5,46L9,74L9,24L10,14L7,2L9-4L-6-10L27,3L18-9L22-26L14-27L9-31L1-39L-6-36L-11-30L15-4L12,2L10,8L11,17L8-4ZM-92,39L8-32L15-17L8,21L6,30L2,33L-4,21L-13,32L-21,29L-15,9L-22-2L-12-5L-10-42L-2-48L5-32L21-43L15-16L17-5L13,4L-23,31L-8,28L3,15L5,7L8-4Z"],"R":[205,"M237-18L-3-8L-6-1L-29,10L-94,18L-26,8L13-25L-6-6L-9,4L-22,33L-23,56L-19,75L7,27L32,21L45,13L49,2L27-10L5-13L-5-15L-94-92L-13-19L-2-18L12-12L19-9L40-11L73-9L22-9ZM-70,193L-4,6L-10,4L-32,0L-55-17L-29-18L-2-8L24-81L28,33L73,66Z"],"S":[182,"M176,58L-6-28L-24-22L-39-13L-36,6L-6,9L8,11L13-8L13-1L19,3L20,9L16,15L4,19L-8,10L-19,8L-66,11L-29,10L-16,17L2,23L19,24L33,23L47,21L24,1L6-9L0-14L-14-45L-5,0L3,48L-2,3L-9,0L-30-10L-25-15L-25-25L-7-17L9-9L18-7L88-17L20-15Z"],"T":[171,"M237,220L-6-7L-100-10L-39-10L22-76L37-106L1-21L-4-9L-6-2L-4,3L-3,24L-33,89L-29,95L-81-9L-11,2L-5,9L5,10L12-2L78,9L4,9L11-7L43,8L98,7Z"],"U":[160,"M176-18L-4-7L-12,1L-43,44L-16-18L-16-6L-18,7L-18,15L-15,24L-10,33L-5,46L4,30L8,2L6-5L6-65L14-44L15-19L17-3L11,10L6,19L-12,59L0,66L6,12L13-3L10-68L3-58L23-41ZM-34,102L-5,22L4-45Z"],"V":[134,"M118,48L-11-48L-5-6L-8,3L-28,28L-29,37L-18,34L-10,30L1,19L5,5L6-2L10-30L16-30L27-40L20-22L5,31L-2,45L-10,57L-15,61L10,9L7-2L4-5Z"],"W":[224,"M208,45L-3-15L-8-12L-15-6L-17,1L-20,5L-25,13L-38,34L-11-36L-5-5L-8,2L-20,21L-18,34L-15,49L-3,34L6,1L5-5L23-69L22-38L5,1L4,13L-2,41L6,7L9-1L22-37L28-29L27-16L17-2L10,3L4,7L-1,22L-14,58L-32,81L-28,45L3,13L15,3L17-29L40-108L15-47Z"],"X":[165,"M163,19L-2-5L-6-1L-82,72L4-55L-5-8L-10-1L-9,83L-64,87L-7,17L6,10L4,2L5-4L37-59L20-24L6,93L8,23L5,5L6,0L2-22L-9-81L-1-34L74-70L14-18Z"],"Y":[126,"M127,134L-6-10L-24,6L-1-3L3-63L12-98L0-18L-5-5L-10,10L-10,37L-9,147L-9,11L-53,38L-18,21L-1,6L4,9L6,3L26-28L46-34L11,86L-1,22L8,5L8-1L5-7L0-15L-11-102L8-8Z"],"Z":[225,"M225,32L-9-9L-41,0L-106-26L-33-1L-16,6L-6,17L7,24L21,34L54,73L10,22L-5,7L-16,4L-69-3L-11,7L2,8L7,7L89-6L19-7L6-9L-3-17L-11-21L-68-92L-7-18L0-11L20-2L138,22L22,0Z"],"a":[195,"M206,83L-7-18L-17-20L-21-14L-24-9L-21,0L-19,6L-17,13L-8,15L-21-27L-13-6L-8,7L-7,20L2,28L11,33L15,24L12,7L10-2L2-21L11-7L1-32L5-18L19-18L19-3L24,5L22,15L22,26L6,1ZM-138,13L-1,12L-4,1L-14-26L-5-23L5-17L15,32Z"],"b":[132,"M111,80L-4-32L-13-26L-16-14L-14,5L-5,7L0,6L5,2L7-3L8,9L7,15L4,22L-4,34L-8,13L-7,1L-14-37L-3-42L-10-10L-7,1L-5,31L-44,141L-9,56L-1,22L3,6L8,2L4-4L14-90L17-62L16-41L18,40L8,9L11,3L13-6L11-15L8-18Z"],"c":[147,"M131,73L-3-15L-14-14L-23-18L-23-10L-15-1L-16,6L-12,11L-6,13L0,28L11,31L13,21L23,19L9-3L2-6L-22-23L-14-24L-7-30L5-14L16-8L20,2L23,13L28,28L4,0Z"],"d":[144,"M129,64L-4-7L4-16L-2-7L-14-3L-7,9L-20-10L-25-3L-13,2L-13,7L-16,27L0,39L8,18L11,9L11,3L12-3L31-27L-29,176L6,7L8-1L5-9L29-166L9-35ZM-20-18L-17,30L-16,19L-13,8L-10-3L-8-31L1-11L8-13L20-9L20,3Z"],"e":[140,"M127,42L-2-8L-10-10L-32-12L-25,0L-23,15L-13,26L-2,36L9,32L18,25L15,6L16-4L15-10L6-14L-4-10L-9-10L-31-17L-7,4L1,10L25,15L5,10L-4,6L-10,1L-16-14L-8-17L-5-23L1-16L8-17L13-11L19-6L16,3L29,13Z"],"f":[156,"M147,287L-2-10L-34,13L-25-3L-17-21L-9-27L-2-41L13-49L67-8L-14-8L-36,1L-6-3L1-13L25-48L7-23L-5-27L-6-9L-6-1L-7,8L7,21L-2,11L-39,78L-37-16L-9,4L-2,8L9,10L33,10L-10,39L-3,40L6,37L14,27L17,15L22,5L35-6L12-7Z"],"g":[132,"M115,35L-6-10L15-56L-1-38L-8-16L-13-11L-13-4L-20,2L-14,9L-8,11L-5,19L1,15L16,34L31,40L-4,13L-16-25L-14-8L-14,2L-14,12L-10,20L-4,21L1,25L6,26L9,20L14,16L17,6L17-5L1-6L-4-7L-6,2L-10-2L-18-25L-9-37L2-29L12-19L8-1L6,5L18,32L3,50L9,4L10-9L3-64L3-7L4,4ZM-8-60L-8,26L-31-44L-3-30L6-11L9-7L17,2L13,14L1,26Z"],"h":[154,"M144,74L1-6L-12-15L-8-5L-9,0L-16,11L-10,26L-25-54L-8,2L-8,9L-10,32L-19,145L-1,35L6,20L7-3L7-17L1-44L22-142L23,52L6,8L14-5L8-36L8-16L5-2L11,9Z"],"i":[62,"M40,184L-23-15L-11,2L-6,8L3,10L9,6L18-4ZM23-157L-12-6L-9,12L-20,60L6,15L9-5L9-18Z"],"j":[62,"M36,182L-18-14L-13,2L-5,6L2,12L7,6L16-3ZM41-229L-4-10L-11-10L-12-4L-14,1L-37,14L-20,23L-2,17L4,3L21-23L15-10L22-6L16,2L0,18L-26,102L-1,16L5,8L5-3L8-20Z"],"k":[159,"M158,43L-4-7L-45-9L-33,4L-22,9L6-34L-4-4L-8,2L-10,26L-33,124L-4,30L5,20L6,1L4-10L26-108L11,32L22,37L15,11L15-4L-28-40L-11-23L-4-28L5-14L26-12L60,2Z"],"l":[84,"M69,12L-8-7L-7,7L-21,67L-17,120L-2,27L5,13L7-3L6-15L14-109Z"],"m":[210,"M194,38L-4-8L-10-4L-16,5L-12,23L-8,31L-18-51L-10-10L-9-1L-11,17L-24,66L-7-34L-3-50L-5-6L-8,0L-14,20L-14,39L-6,35L-1,35L9,5L9-4L3-40L15-52L10,61L8,20L9,10L12-17L15-51L10-22L29,65L4,6L9-1L7-11L11-55Z"],"n":[141,"M136,49L-5-8L-9-6L-29,8L-16,17L-14,32L-16-49L-13-18L-7,1L-4,6L-3,57L2,49L7,5L5-3L2-82L22,64L6,10L4,1L9-8L6-37L8-18L16-13L13-3L12,1Z"],"o":[112,"M88,86L-5-22L-14-18L-16-3L-15,9L-10,19L-3,26L7,27L12,17L14,2L24-18ZM-12-31L-6,26L-12-1L-5-5L-3-31L7-21L8-1L4,6Z"],"p":[151,"M144,116L-3-17L-13-18L-59-45L15-102L-3-15L-10-4L-5,8L-15,109L-5,91L-30-13L-16-17L-8,4L-4,12L9,12L25,13L61,13L23-1L17-6L16-11ZM-14-12L-7,6L-16,6L-36-2L0-67L42,30L12,14Z"],"q":[118,"M110-37L-2-11L-5-5L-11,1L-5,6L-13,98L-21-19L-10-4L-15,7L-11,18L-3,20L7,26L13,19L18,14L13,2L8-2L24-31L2-82L6-46ZM-29,123L-5,12L-6,4L-8-1L-10-7L-15-34L6-20L9,1L9,10Z"],"r":[126,"M110,122L-10-8L-34-1L-13-8L-4-25L6-42L-6-8L-7,1L-10,18L-7,41L1,22L6,17L7,4L9-9L22,7L25,0L12-3Z"],"s":[124,"M106,53L-7-14L-18-10L-36-6L-23,4L-1,14L46,4L13,4L5,7L-37,22L-14,13L-5,26L7,15L16,8L25,2L25-10L1-4L-6-8L-23,6L-16-3L-7-5L-2-11L8-13L41-26Z"],"t":[128,"M122,181L-15-12L-43-23L21-94L-2-13L-5-6L-6,2L-6,10L-3,33L-16,60L-79-44L-7,0L-5,6L0,7L12,9L76,40L-12,66L5,10L7-3L16-68L57,24Z"],"u":[148,"M148,66L-9-10L-23-11L-13-1L-20,14L-18-21L-14,0L-11,9L-10,20L-12,54L7,4L8-3L9-40L12-24L7,2L8,13L8,44L-2,12L10,6L7-1L3-6L-1-43L10-19L10-2L24,9Z"],"v":[113,"M94,141L-11-58L-3-44L-4-9L-7-2L-18,13L-19,24L-11,28L-3,26L5,3L8-4L18-43L12-14L10,81L11,8L9-3Z"],"w":[155,"M137,176L1-4L-5-9L-1-78L-6-46L-10-4L-8,1L-25,34L-12-29L-6-4L-8,1L-12,13L-14,23L-13,31L-1,15L5,4L8-4L14-34L16-25L9,31L-1,33L5,6L9-1L7-9L10-36L9-17L5,14L0,88L15,9Z"],"x":[147,"M133,37L-5-10L-13-3L-13,5L-29,22L-14-43L-8-7L-8,2L-3,8L18,53L-37,59L-4,19L3,6L6,2L8-4L14-37L17-23L18,72L4,6L10-3L-1-16L-17-72L27-22L13-6L9,0Z"],"y":[113,"M100,187L-22-132L-8-121L-7-8L-6,10L-4,27L6,86L-43,32L-9,16L8,5L46-36L20,120L9,13L7-3Z"],"z":[162,"M162,82L-1-9L-5-3L-37-10L-63-27L-20-3L-10,9L2,14L54,73L-61-14L-6,4L-2,9L78,20L10-2L10-10L-59-77L-2-6L92,39L14,0Z"]};
const INK = { light: "#111111", dark: "#FFFFFF" }, FULL = { maxWidth: "infinity", maxHeight: "infinity" }, HOUR = 3600000;
const r3 = v => Math.round(v * 1000) / 1000;
const clean = s => String(s ?? "").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014\u00B7]/g, "-").normalize("NFD").replace(/[^ -~]/g, "").replace(/\s+/g, " ").trim();
const wide = (s, z) => [...s].reduce((n, c) => n + (G[c] ?? G["?"])[0], 0) * z / 400;
// One line of pen writing. z is the pen size, and Paths are split at 200 steps.
const pen = (s, z, max, o) => {
  z = Math.min(z, z * max / (wide(s, z) + 8));
  const w = wide(s, z) + 8, h = z * 1.05, parts = [[]];
  let x = 3;
  for (const c of s) {
    const [adv, d] = G[c] ?? G["?"], steps = [];
    let px = 0, py = 0;
    for (const p of d.match(/[A-Z][^A-Z]*/g) ?? []) {
      if (p === "Z") { steps.push(["Z"]); continue; }
      const n = p.match(/-?\d+/g).map((v, i) => +v + (i % 2 ? py : px));
      [px, py] = n.slice(-2);
      steps.push([p[0], ...n.map((v, i) => i % 2 ? r3((z * 0.76 - v * z / 400) / h) : r3((x + v * z / 400) / w))]);
    }
    if (parts.at(-1).length + steps.length > 200) parts.push([]);
    parts.at(-1).push(...steps);
    x += adv * z / 400;
  }
  return ZStack({ width: w, height: h, label: s, ...o }, parts.map(d => Path({ d, fill: INK, width: w, height: h })));
};
const ring = [["M", .52, .1], ["C", .2, .06, .06, .34, .1, .58], ["C", .15, .9, .55, .98, .78, .8], ["C", .98, .62, .95, .28, .74, .16], ["C", .64, .1, .52, .1, .42, .15]];
const loop = [["M", .16, .2], ["C", .45, -.02, .98, .02, .985, .45], ["C", .99, .95, .5, .99, .25, .96], ["C", -.02, .92, -.02, .3, .2, .14], ["C", .3, .06, .42, .04, .55, .05]];
const under = [["M", 0, .5], ["C", .3, .1, .6, .9, 1, .3]];
const star = [["M", .5, .04], ["L", .74, .94], ["L", .03, .37], ["L", .97, .34], ["L", .24, .95], ["L", .53, .02]];
const line = (d, w, h, o) => Path({ d, stroke: INK, lineWidth: 1.8, lineCap: "round", width: w, height: h, ...o });
const wrap = (s, z, max) => s.split(" ").reduce((a, w) => { const j = a.length ? a.at(-1) + " " + w : w; if (a.length && wide(j, z) + 8 <= max) a[a.length - 1] = j; else a.push(w); return a; }, []);
// The largest pen size at which the words fit in n lines.
const fit = (s, sizes, max, n) => sizes.find(z => { const l = wrap(s, z, max); return l.length <= n && l.every(x => wide(x, z) + 8 <= max); }) ?? sizes.at(-1);

const ROUTINE = ["Water", "Quiet time and gratitude", "Easy run, 1 mile or more"], PREP = ["Lay out shoes"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const modeAt = ms => { const h = new Date(ms).getHours(); return h < 5 || h >= 21 ? "night" : h < 12 ? "morning" : "today"; };
// The day starts at 5 AM, so ticks after midnight still belong to the evening before.
const dayStart = ms => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getHours() < 5 ? 1 : 0), 5).getTime(); };
const dayOf = ms => { const d = new Date(dayStart(ms)); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const dateText = d => MONTHS[d.getMonth()] + " " + d.getDate();
const clock = (ms, h24) => { const d = new Date(ms), h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0"); return h24 ? h + ":" + m : (h % 12 || 12) + (m === "00" ? "" : ":" + m) + (h < 12 ? " AM" : " PM"); };
const doneOf = ctx => ctx.state.day === dayOf(ctx.now) ? ctx.state.done : [];
const STALE = 49 * HOUR;
const link = u => /^https:\/\/\S+$/.test(String(u ?? "")) ? String(u) : "";
const list = v => Array.isArray(v) ? v.filter(x => x && typeof x === "object") : [];

// What to do, in order: an event that runs or starts within 30 minutes, the morning routine, then the tasks.
const plan = ctx => {
  const s = ctx.state, now = ctx.now, mode = modeAt(now), done = doneOf(ctx), h24 = ctx.units?.hours === 24, open = x => !done.includes(x.id);
  const events = s.events.filter(e => e.to > now).map(e => ({ id: e.from + e.t, t: e.t, u: e.u, from: e.from, to: e.to, meta: (e.from > now ? "at " + clock(e.from, h24) : "now, until " + clock(e.to, h24)) })).filter(open);
  const end = dayStart(now) + 24 * HOUR, live = events.filter(e => e.from - now <= HOUR / 2);
  const base = new Date(new Date(now).getFullYear(), new Date(now).getMonth(), new Date(now).getDate()).getTime();
  const todos = s.todos.map(x => {
    const due = Date.parse(x.due + "T00:00:00"), n = Math.round((base - due) / (24 * HOUR));
    return { id: x.u || x.t, t: x.t, u: x.u, meta: !Number.isFinite(due) ? "" : n > 0 ? n + (n === 1 ? " day late" : " days late") : n === 0 ? "due today" : "due " + dateText(new Date(due)) };
  });
  const next = events.find(e => e.from - now > HOUR / 2), when = next && (next.from < end ? "" : next.from < end + 24 * HOUR ? "Tomorrow " : DAYS[new Date(next.from).getDay()] + " ") + clock(next.from, h24);
  const own = (a, meta) => a.map(t => ({ id: t, t, u: "", meta }));
  const queue = (mode === "night" ? [...live, ...own(PREP, "for tomorrow")] : [...live, ...(mode === "morning" ? own(ROUTINE, "morning") : []), ...todos]).filter(open);
  return { mode, queue, next: next ? { t: next.t, u: next.u, when } : null, count: done.length };
};

widget = {
  layout: 2,
  initialState: { day: "", done: [], at: 0, kpis: [], insight: "", teams: [], events: [], todos: [] },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), s = ctx.state;
    if (!d || typeof d !== "object") return;
    s.at = Date.parse(d.at) || 0;
    s.kpis = list(d.kpis).slice(0, 3).map(k => ({ v: Number(k.value) || 0, l: clean(k.label), u: link(k.link) })).filter(k => k.l);
    s.insight = clean(d.insight);
    s.teams = list(d.teams).slice(0, 5).map(k => ({ v: Number(k.late) || 0, l: clean(k.team) })).filter(k => k.l);
    s.events = list(d.events).slice(0, 12).map(e => ({ t: clean(e.title), from: Date.parse(e.start), to: Date.parse(e.end), u: link(e.link) })).filter(e => e.t && e.from && e.to).sort((a, b) => a.from - b.from);
    s.todos = list(d.tasks).slice(0, 6).map(x => ({ t: clean(x.title), due: String(x.due ?? ""), u: link(x.link) })).filter(x => x.t);
  },
  timeline(ctx) {
    const d = new Date(ctx.now), at = [], old = ctx.state.at ? ctx.state.at + STALE : 0;
    for (let n = 0; n < 2; n++) for (const h of [5, 12, 21]) at.push(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime());
    for (const e of ctx.state.events) at.push(e.from - HOUR / 2, e.from, e.to);
    const soon = [...new Set(at)].filter(t => t > ctx.now + 60000 && t !== old).sort((a, b) => a - b).slice(0, ctx.family === "extraLarge" ? 1 : 2);
    return [...soon, ...(old > ctx.now ? [old] : [])].sort((a, b) => a - b).map(t => ({ at: t }));
  },
  relevantNow(ctx) { return ctx.state.events.some(e => e.from - ctx.now <= HOUR / 2 && e.from > ctx.now); },
  actions: {
    mark(ctx, a) {
      const s = ctx.state, day = dayOf(ctx.now);
      if (s.day !== day) { s.day = day; s.done = []; }
      if (!s.done.includes(a.id)) s.done.push(a.id);
    },
    undo(ctx) { ctx.state.done = doneOf(ctx).slice(0, -1); },
  },
  render(ctx) {
    const f = ctx.family, small = f === "small", medium = f === "medium", xl = f === "extraLarge", W = ctx.width - 40, s = ctx.state;
    const p = plan(ctx), night = p.mode === "night", hero = p.queue[0], old = s.at > 0 && ctx.now >= s.at + STALE, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
    const root = { align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading", containerBackground: { linear: [{ light: "#FFFFFF", dark: "#000000" }, { light: "#FFFFFF", dark: "#000000" }] }, color: INK, tint: INK };
    const go = (u, kid) => u ? Link(u, kid) : kid;
    const m = small ? 20 : 24;
    const tick = (x, h, y = 0) => Button({ action: "mark", args: { id: x.id }, label: "Mark done", width: small ? 32 : 34, height: h }, HStack({ width: small ? 32 : 34, height: h, frameAlign: small ? "bottomLeading" : "leading" }, line(ring, m, m, { offset: { x: 0, y } })));
    const undo = h => Button({ action: "undo", label: "Undo the last check", hidden: !p.count, width: 52, height: 32 }, VStack({ width: 52, height: 32, frameAlign: "trailing" }, pen("undo", h, 52)));
    // The next move: circled, with its time or how late it is under it.
    const empty = night && s.at ? "Good night" : p.count ? "That list is done." : s.at ? "Nothing next. Breathe." : "Nothing planned yet.";
    const big = (h, sizes, lines) => {
      if (!hero) return HStack({ height: h, spacing: 8, ...LEFT, ...(small ? { align: "bottom", frameAlign: "bottomLeading" } : {}) }, pen(empty, small ? 22 : 34, W - 34), s.at || p.count ? line(star, 24, 24, { lineWidth: 1.5 }) : null);
      if (small) {
        const z = fit(hero.t, sizes, W, lines), rows = wrap(hero.t, z, W);
        return VStack({ align: "leading", spacing: 0, height: h, ...LEFT, frameAlign: "bottomLeading" }, VStack({ align: "leading", spacing: -z * 0.19 }, rows.map(r => pen(r, z, W))), HStack({ height: 32, spacing: 0 }, tick(hero, 32), pen(hero.meta || "next", 18, W - 32)));
      }
      const w = W - 34, z = fit(hero.t, sizes, w - 30, lines), rows = wrap(hero.t, z, w - 30), meta = medium && rows.length > 1 ? "" : hero.meta;
      const bw = Math.min(w, Math.max(...rows.map(r => wide(r, z))) + 38), bh = rows.length * z * 0.86 + z * 0.35;
      return HStack({ align: "top", height: h, spacing: 0, ...LEFT }, tick(hero, h, (bh - h) / 2), go(hero.u, VStack({ align: "leading", spacing: 0, height: h, ...LEFT, frameAlign: "topLeading" },
        ZStack({ width: bw, height: bh }, VStack({ align: "leading", spacing: -z * 0.19 }, rows.map(r => pen(r, z, w - 30))), line(loop, bw, bh)),
        meta ? pen(meta, 19, w, { offset: { x: 12, y: 0 } }) : null)));
    };
    const row = (x, h, o) => x ? HStack({ height: h, spacing: 0, ...LEFT }, x.id ? tick(x, h) : null, go(x.u, HStack({ height: h, ...LEFT }, ZStack({}, pen(x.t, 25, W - (x.id ? 34 : 0)), o ? line(under, Math.min(wide(x.t, 25), W - 40), 5, { offset: { x: 0, y: 11 } }) : null)))) : VStack({ height: h });
    const soon = p.next && { t: p.next.when + "  " + p.next.t, u: p.next.u };
    const kpi = (k, w, z, lab) => go(k.u, VStack({ align: "leading", spacing: -4, width: w, frameAlign: "leading" }, pen(String(k.v), z, w), pen(k.l, lab, w - 4)));
    const today = new Date(dayStart(ctx.now)), stamp = old ? "as of " + dateText(new Date(s.at)) : DAYS[today.getDay()] + ", " + dateText(today);
    const name = night ? "Wind down" : "Today", k0 = s.kpis[0];
    if (small) return VStack(root,
      HStack({ height: 34, spacing: 0, ...LEFT }, old ? pen(stamp, 20, 70) : k0 && !night ? HStack({ align: "bottom", spacing: 2 }, pen(String(k0.v), 36, 46), pen(k0.l, 20, 34)) : pen(name, 28, 70), Spacer({ minLength: 0 }), undo(18)),
      Spacer({ minLength: 0 }), big(86, [24, 22, 20, 18], 2));
    if (medium) return VStack(root,
      HStack({ height: 34, spacing: 12, ...LEFT }, old || night || !k0 ? pen(old || !night ? stamp : name, 28, 200) : s.kpis.slice(0, 2).map(k => go(k.u, HStack({ align: "bottom", spacing: 2 }, pen(String(k.v), 34, 44), pen(k.l, 20, 74)))), Spacer({ minLength: 0 }), undo(20)),
      ...(soon || p.queue[1] ? [big(56, [27, 25, 23, 21], 2), row(soon ?? p.queue[1], 32, !!soon)] : [Spacer({ minLength: 0 }), big(56, [27, 25, 23, 21], 2)]));
    const w3 = W / 3, top = Math.max(1, ...s.teams.map(t => t.v));
    const numbers = night ? VStack({ height: xl ? 84 : 62, ...LEFT, align: "leading" }, pen(p.count ? p.count + (p.count === 1 ? " thing done today" : " things done today") : "Rest now", 34, W))
      : HStack({ height: xl ? 84 : 62, spacing: 0, ...LEFT }, s.kpis.map(k => kpi(k, w3, xl ? 60 : 42, xl ? 22 : 20)));
    const bars = !xl ? null : VStack({ align: "leading", spacing: 0, height: 150, frameAlign: "topLeading", maxWidth: "infinity", hidden: !s.teams.length }, pen("Late by team", 24, W), s.teams.map(t =>
      HStack({ height: 24, spacing: 8 }, HStack({ width: 112, frameAlign: "leading" }, pen(t.l, 21, 112)), HStack({ width: 34, frameAlign: "leading" }, pen(String(t.v), 22, 34)), HStack({ width: 130, frameAlign: "leading" }, line([["M", 0, .5], ["L", 1, .42]], Math.max(2, 126 * t.v / top), 8, { lineWidth: 6 })))));
    return VStack(root,
      HStack({ height: 36, spacing: 0, ...LEFT }, pen(name, 38, 150), Spacer({ minLength: 0 }), pen(stamp, 24, 130)),
      numbers,
      HStack({ height: xl ? 40 : 32, ...LEFT }, night || !s.insight ? null : pen(s.insight, xl ? 26 : 24, W)),
      bars,
      big(xl ? 100 : 86, xl ? [36, 32, 28, 25, 22] : [32, 29, 26, 23, 20], 2),
      row(p.queue[1], xl ? 40 : 34), row(soon, xl ? 36 : 32, true),
      HStack({ height: 32, spacing: 0, ...LEFT }, pen(p.count + " done today", 20, 120, { hidden: !p.count || night }), Spacer({ minLength: 0 }), undo(22)));
  },
};

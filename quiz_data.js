/**
 * Generated offline fallback. Do not edit directly.
 * Edit quiz-manifest.json and files in quizzes/, then run:
 * pwsh -File .\scripts\build-offline-fallback.ps1
 */
window.DEFAULT_QUIZ_DATA = {
  "quizId": "seg1201-quiz-01",
  "title": "Revision Quiz",
  "course": "Database Systems",
  "description": "Choose one answer. Your first choice is scored immediately with instant red/green visual feedback, the correct answer revealed, and an in-depth rationale.",
  "sections": [
    {
      "id": "sec-1",
      "code": "1",
      "title": "1. Relational database model",
      "description": "Week 2: Data modelling, business rules, redundancy, relational databases, keys, NULL and relational set operators.",
      "items": [
        {
          "id": "q1",
          "question": "Before creating tables for a new database, why would the designer draw a data model?",
          "options": [
            {
              "key": "A",
              "text": "To replace the data itself"
            },
            {
              "key": "B",
              "text": "To provide a blueprint for the database"
            },
            {
              "key": "C",
              "text": "To enter records"
            },
            {
              "key": "D",
              "text": "To remove all relationships"
            }
          ],
          "answer": "B",
          "explanation": "The model communicates the design before implementation, like an architect’s blueprint.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Data modelling, p. 5",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 5
            }
          ]
        },
        {
          "id": "q2",
          "question": "Which option is an attribute of Library Book in the table?",
          "options": [
            {
              "key": "A",
              "text": "Library book"
            },
            {
              "key": "B",
              "text": "Customer"
            },
            {
              "key": "C",
              "text": "ISBN number"
            },
            {
              "key": "D",
              "text": "Loan"
            }
          ],
          "answer": "C",
          "explanation": "A library book is an entity; its ISBN describes it, just as its author and category do.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Entities and attributes, p. 7",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 7
            }
          ],
          "context": {
            "type": "table",
            "title": "Library Book — illustrative rows using the slide’s attributes",
            "columns": [
              "ISBN number",
              "Author",
              "Category"
            ],
            "rows": [
              [
                "9780133970777",
                "Elmasri and Navathe",
                "Databases"
              ],
              [
                "9780132350884",
                "Robert C. Martin",
                "Programming"
              ]
            ]
          }
        },
        {
          "id": "q3",
          "question": "Using the business rules in the table, which option correctly classifies relationships 1, 2 and 3, in that order? Read each pair from the first entity to the second.",
          "options": [
            {
              "key": "A",
              "text": "One-to-many; one-to-one; many-to-many"
            },
            {
              "key": "B",
              "text": "One-to-one; one-to-many; many-to-many"
            },
            {
              "key": "C",
              "text": "One-to-one; many-to-many; one-to-many"
            },
            {
              "key": "D",
              "text": "Many-to-many; one-to-many; one-to-one"
            }
          ],
          "answer": "B",
          "explanation": "1. School–Headteacher is one-to-one: each school has one headteacher, and each headteacher leads one school. 2. School–Teacher is one-to-many: a school can have several teachers, but each teacher works at one school in this example. 3. Pupil–Lesson is many-to-many: a pupil can attend several lessons, and a lesson can have several pupils. A junction table records one pupil–lesson pairing per row.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Data Model Basic Building Blocks — Relationships, p. 8",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 8
            }
          ],
          "context": {
            "type": "table",
            "title": "Relationship examples from the Week 2 slide",
            "columns": [
              "Pair",
              "Entities",
              "Business rule"
            ],
            "rows": [
              [
                "1",
                "School → Headteacher",
                "Each school has one headteacher, and each headteacher leads one school."
              ],
              [
                "2",
                "School → Teacher",
                "A school can have many teachers, and each teacher works at one school."
              ],
              [
                "3",
                "Pupil → Lesson",
                "A pupil can attend many lessons, and a lesson can have many pupils."
              ]
            ]
          }
        },
        {
          "id": "q4",
          "question": "A business is defining rules for its customer invoices. Which proposed rule protects data integrity rather than changing how invoices are displayed?",
          "options": [
            {
              "key": "A",
              "text": "List invoices alphabetically"
            },
            {
              "key": "B",
              "text": "Show invoices in a larger font"
            },
            {
              "key": "C",
              "text": "Display the newest invoice first"
            },
            {
              "key": "D",
              "text": "Give each customer invoice a unique identifying number"
            }
          ],
          "answer": "D",
          "explanation": "The uniqueness constraint prevents two invoices from receiving the same identifying number.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Constraints, p. 9",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 9
            }
          ]
        },
        {
          "id": "q5",
          "question": "A customer has not made any bookings today. Using the rules in the table, which proposed booking can the travel agency accept?",
          "options": [
            {
              "key": "A",
              "text": "One booking with one agent, one travel package and one payment transaction"
            },
            {
              "key": "B",
              "text": "One booking with two agents, one travel package and one payment transaction"
            },
            {
              "key": "C",
              "text": "One booking with one agent, two travel packages and one payment transaction"
            },
            {
              "key": "D",
              "text": "One booking with one agent, one travel package and two payment transactions"
            }
          ],
          "answer": "A",
          "explanation": "A satisfies all four rules shown. The customer has not booked today, so this would be their first booking of the day. The booking has only one agent, one package and one payment transaction. B breaks the agent rule, C breaks the package rule, and D breaks the payment rule. The daily limit applies to the number of bookings per customer, not to the number of packages or payments in a booking.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Travel agency case scenario — Business rules, p. 11",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 11
            }
          ],
          "context": {
            "type": "table",
            "title": "Travel agency — rules for this question",
            "columns": [
              "What is checked",
              "Business rule"
            ],
            "rows": [
              [
                "Bookings per customer",
                "A customer can make at most one booking per day."
              ],
              [
                "Agent handling a booking",
                "A booking can be handled by only one agent."
              ],
              [
                "Package in a booking",
                "Each booking must have exactly one package."
              ],
              [
                "Payment for a booking",
                "Each booking must have exactly one associated payment transaction."
              ]
            ]
          }
        },
        {
          "id": "q6",
          "question": "A designer wants to show the main entities and their broad relationships without deciding how the database will store them. Which model is appropriate?",
          "options": [
            {
              "key": "A",
              "text": "Physical data model"
            },
            {
              "key": "B",
              "text": "Conceptual data model"
            },
            {
              "key": "C",
              "text": "Logical data model"
            },
            {
              "key": "D",
              "text": "Database records"
            }
          ],
          "answer": "B",
          "explanation": "A conceptual model shows the entities and broad relationships without the detailed database structure.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Conceptual data model, p. 17",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 17
            }
          ]
        },
        {
          "id": "q38",
          "question": "Which model identifies key and non-key attributes without specifying a particular DBMS implementation?",
          "options": [
            {
              "key": "A",
              "text": "Conceptual data model"
            },
            {
              "key": "B",
              "text": "Physical data model"
            },
            {
              "key": "C",
              "text": "Logical data model"
            },
            {
              "key": "D",
              "text": "Database records"
            }
          ],
          "answer": "C",
          "explanation": "A logical model adds attribute and key detail but does not depend on how a particular DBMS implements it.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Logical data model, p. 18",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 18
            }
          ]
        },
        {
          "id": "q39",
          "question": "In a physical data model, how are entity attributes represented?",
          "options": [
            {
              "key": "A",
              "text": "As relationships only"
            },
            {
              "key": "B",
              "text": "As complete rows"
            },
            {
              "key": "C",
              "text": "As separate databases"
            },
            {
              "key": "D",
              "text": "As table columns"
            }
          ],
          "answer": "D",
          "explanation": "The slide maps entities to tables and their attributes to columns.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Physical data model, p. 19",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 19
            }
          ]
        },
        {
          "id": "q40",
          "question": "What is data redundancy in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "The same data appearing in multiple records or places"
            },
            {
              "key": "B",
              "text": "Data that has not yet been entered"
            },
            {
              "key": "C",
              "text": "A link between two tables"
            },
            {
              "key": "D",
              "text": "A distinct identifier for each record"
            }
          ],
          "answer": "A",
          "explanation": "Repeated copies of the same fact are redundant. If one copy changes and another does not, the records can disagree.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Data redundancy, p. 20",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 20
            }
          ]
        },
        {
          "id": "q41",
          "question": "How does the lecture distinguish a relational database from a flat-file database?",
          "options": [
            {
              "key": "A",
              "text": "It stores everything in one unlinked table."
            },
            {
              "key": "B",
              "text": "It groups data into entities stored in multiple linked tables."
            },
            {
              "key": "C",
              "text": "It stores only numerical data."
            },
            {
              "key": "D",
              "text": "It cannot store related entities."
            }
          ],
          "answer": "B",
          "explanation": "A relational database represents entities in separate tables and links those tables instead of keeping everything in one flat file.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Relational databases, p. 22",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 22
            }
          ]
        },
        {
          "id": "q42",
          "question": "What is the role of a primary key?",
          "options": [
            {
              "key": "A",
              "text": "To set the display order"
            },
            {
              "key": "B",
              "text": "To repeat a value in every row"
            },
            {
              "key": "C",
              "text": "To uniquely identify a record"
            },
            {
              "key": "D",
              "text": "To mark a missing value"
            }
          ],
          "answer": "C",
          "explanation": "A primary key identifies one record. Two records cannot share the same primary-key value.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Keys, p. 24",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 24
            }
          ]
        },
        {
          "id": "q37",
          "question": "What can you conclude from the NULL in John’s Phone No. column?",
          "context": {
            "type": "table",
            "title": "Reference table for NULL values",
            "columns": [
              "Name",
              "Place",
              "Phone No."
            ],
            "rows": [
              [
                "Tom",
                "USA",
                "20394568"
              ],
              [
                "John",
                "UAE",
                "NULL"
              ],
              [
                "Andy",
                "NULL",
                "65482313"
              ]
            ]
          },
          "options": [
            {
              "key": "A",
              "text": "John’s phone number is zero."
            },
            {
              "key": "B",
              "text": "John has a phone number but chose not to share it."
            },
            {
              "key": "C",
              "text": "John does not have a phone number."
            },
            {
              "key": "D",
              "text": "No phone number is recorded for John, and the table does not tell us why."
            }
          ],
          "answer": "D",
          "explanation": "NULL represents a missing value, not zero. John’s number could be unknown, deliberately withheld, or not applicable. For example, a number not yet entered and a number withheld for privacy can both appear as NULL.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Importance of NULL Value, p. 27",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 27
            }
          ]
        },
        {
          "id": "q44",
          "question": "In the relational model, what do relational set operators manipulate?",
          "options": [
            {
              "key": "A",
              "text": "Database passwords"
            },
            {
              "key": "B",
              "text": "File names"
            },
            {
              "key": "C",
              "text": "Display settings"
            },
            {
              "key": "D",
              "text": "Relations"
            }
          ],
          "answer": "D",
          "explanation": "The lecture’s review question identifies relations as what relational set operators manipulate.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2: Relational set operators, p. 37",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 37
            }
          ]
        }
      ],
      "references": [
        {
          "label": "Week 2 lecture",
          "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf"
        }
      ],
      "subject": "SQL"
    },
    {
      "id": "sec-2",
      "code": "2",
      "title": "2. Entity relationship modelling and keys",
      "description": "Attribute classifications (derived, composite, multivalued), primary and foreign keys, candidate keys, cardinality, and referential integrity.",
      "items": [
        {
          "id": "q9",
          "question": "Which term describes a unique identifier that was not chosen as the primary key?",
          "options": [
            {
              "key": "A",
              "text": "Composite key"
            },
            {
              "key": "B",
              "text": "Foreign key"
            },
            {
              "key": "C",
              "text": "Primary key"
            },
            {
              "key": "D",
              "text": "Alternate key"
            }
          ],
          "answer": "D",
          "explanation": "An alternate key uniquely identifies a record but is not the chosen primary key. It can still be used to look up the record.",
          "references": [
            {
              "label": "Week 3 ER modelling, p. 6",
              "file": "reference/Oracle APEX/Week 3 - Entity Relationship Modelling 14 Oct 2026.pdf",
              "page": 6
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q7",
          "question": "An Address is broken into street name, postcode and city. What type of attribute is Address?",
          "options": [
            {
              "key": "A",
              "text": "Simple"
            },
            {
              "key": "B",
              "text": "Derived"
            },
            {
              "key": "C",
              "text": "Composite"
            },
            {
              "key": "D",
              "text": "Multivalued"
            }
          ],
          "answer": "C",
          "explanation": "The slide uses Address as a composite attribute because it breaks down into components such as street name, postcode and city.",
          "references": [
            {
              "label": "Week 3 ER modelling, p. 9",
              "file": "reference/Oracle APEX/Week 3 - Entity Relationship Modelling 14 Oct 2026.pdf",
              "page": 9
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q8",
          "question": "An employee’s pay is calculated from hours worked and wage information. What type of attribute is pay?",
          "options": [
            {
              "key": "A",
              "text": "Derived"
            },
            {
              "key": "B",
              "text": "Composite identifier"
            },
            {
              "key": "C",
              "text": "Multivalued"
            },
            {
              "key": "D",
              "text": "Foreign key"
            }
          ],
          "answer": "A",
          "explanation": "Pay is calculated from other attributes, such as hours worked and wage. That makes it derived.",
          "references": [
            {
              "label": "Week 3 ER modelling, p. 9",
              "file": "reference/Oracle APEX/Week 3 - Entity Relationship Modelling 14 Oct 2026.pdf",
              "page": 9
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q10",
          "question": "A bookstore user may have no orders or place several orders; every order has exactly one user. What are the allowed counts for orders per user and users per order, respectively?",
          "options": [
            {
              "key": "A",
              "text": "1; 0..many"
            },
            {
              "key": "B",
              "text": "0..many; 1"
            },
            {
              "key": "C",
              "text": "1..many; 0..1"
            },
            {
              "key": "D",
              "text": "0..1; 1..many"
            }
          ],
          "answer": "B",
          "explanation": "The bookstore allows a user to place zero, one or many orders, but each order must be placed by exactly one user.",
          "references": [
            {
              "label": "Week 3 bookstore practical, p. 3",
              "file": "reference/Oracle APEX/WEEK 3 ERD Sep26.pdf",
              "page": 3
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q15",
          "question": "What do the circle and crow’s foot at the ORDERS end mean?",
          "options": [
            {
              "key": "A",
              "text": "Many users per order"
            },
            {
              "key": "B",
              "text": "Zero or many orders per user"
            },
            {
              "key": "C",
              "text": "Exactly one order per user"
            },
            {
              "key": "D",
              "text": "An order can lack a user"
            }
          ],
          "answer": "B",
          "explanation": "Read the symbols at the Orders end from the User side: the circle allows zero and the crow’s foot allows many.",
          "references": [
            {
              "label": "Week 3 bookstore practical, p. 3",
              "file": "reference/Oracle APEX/WEEK 3 ERD Sep26.pdf",
              "page": 3
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Bookstore ERD excerpt (text notation)",
            "content": "USER ||────o{ ORDERS"
          }
        },
        {
          "id": "q13",
          "question": "Which two columns form the composite primary key in the bookstore example?",
          "options": [
            {
              "key": "A",
              "text": "Order_ID and Quantity"
            },
            {
              "key": "B",
              "text": "Book_ID and Price"
            },
            {
              "key": "C",
              "text": "Order_ID and Price"
            },
            {
              "key": "D",
              "text": "Order_ID and Book_ID"
            }
          ],
          "answer": "D",
          "explanation": "The bookstore rule requires the combination of Order_ID and Book_ID to be unique, not either column by itself.",
          "references": [
            {
              "label": "Week 3 bookstore practical, p. 4",
              "file": "reference/Oracle APEX/WEEK 3 ERD Sep26.pdf",
              "page": 4
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Bookstore order-item details",
            "content": "ORDER_ITEMS(Order_ID, Book_ID, Quantity, Price). Each row records one book on an order. A given book may appear at most once on a given order."
          }
        },
        {
          "id": "q11",
          "question": "The library has one record for a book title and two physical copies of that title. Which foreign key should be added so that each copy points to its book title?",
          "context": {
            "type": "table",
            "title": "Mini Library — book titles and physical copies",
            "columns": [
              "Table",
              "What one row represents",
              "Primary key",
              "Business rule"
            ],
            "rows": [
              [
                "BOOK_TITLE",
                "One book title",
                "BookID",
                "Each title has one or more physical copies."
              ],
              [
                "BOOK_COPY",
                "One physical copy that can be borrowed",
                "CopyID",
                "Each copy belongs to exactly one book title."
              ]
            ]
          },
          "options": [
            {
              "key": "A",
              "text": "BOOK_TITLE.CopyID references BOOK_COPY.CopyID"
            },
            {
              "key": "B",
              "text": "BOOK_COPY.BookID references BOOK_TITLE.BookID"
            },
            {
              "key": "C",
              "text": "LOAN.BookID references BOOK_TITLE.BookID"
            },
            {
              "key": "D",
              "text": "BOOK_COPY.CopyID references BOOK_TITLE.BookID"
            }
          ],
          "answer": "B",
          "explanation": "BOOK_TITLE is the one side and BOOK_COPY is the many side: one title can have several copies, but each copy belongs to exactly one title. So BOOK_COPY.BookID is the foreign key that references BOOK_TITLE.BookID. Each copy has its own CopyID as its primary key. For example, two copies of the same title have different CopyID values but share the same BookID.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 ERD practical: Mini Library, business rules BR3–BR5, p. 1",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 1
            }
          ]
        },
        {
          "id": "q12",
          "question": "In the Mini Café, an order can contain several menu items, and the same menu item can appear on different orders. The café records how many units of each item were ordered on each order. In which table should the Quantity attribute be stored?",
          "options": [
            {
              "key": "A",
              "text": "Order–item junction table"
            },
            {
              "key": "B",
              "text": "Menu item table"
            },
            {
              "key": "C",
              "text": "Order table"
            },
            {
              "key": "D",
              "text": "Menu category table"
            }
          ],
          "answer": "A",
          "explanation": "Quantity describes a particular menu item on a particular order, so it belongs in the Order–item junction table, which links orders to menu items. For example, one order may include two coffees and another may include one coffee. The menu item is the same, but the quantity differs by order. Storing Quantity in the Order table would not tell you how many units of each item were ordered.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 ERD practical: Mini Café Ordering System, p. 2",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 2
            }
          ]
        }
      ],
      "subject": "SQL"
    },
    {
      "id": "sec-3",
      "code": "3",
      "title": "3. Database tables and normalization",
      "description": "Insertion, update and deletion anomalies; 1NF, 2NF and 3NF using the lecture’s player-inventory example.",
      "items": [
        {
          "id": "q16",
          "question": "Alex moves to Sunway but only his Physics row is updated. What anomaly does this create?",
          "options": [
            {
              "key": "A",
              "text": "Insertion anomaly"
            },
            {
              "key": "B",
              "text": "Deletion anomaly"
            },
            {
              "key": "C",
              "text": "Entity integrity violation"
            },
            {
              "key": "D",
              "text": "Update anomaly"
            }
          ],
          "answer": "D",
          "explanation": "Alex’s move from Lumut to Sunway must be recorded in all three rows. Updating just one leaves conflicting addresses.",
          "references": [
            {
              "label": "Anomalies practical, p. 2",
              "file": "reference/Oracle APEX/W2 Practical Anomalies Sep26.pdf",
              "page": 2
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Combined student–subject table — excerpt from the practical",
            "columns": [
              "SID",
              "SName",
              "SAddress",
              "SubjectOpted",
              "CreditValue"
            ],
            "rows": [
              [
                "401",
                "Adam",
                "Ipoh",
                "Computer",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Physics",
                "4"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Maths",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Biology",
                "4"
              ]
            ]
          }
        },
        {
          "id": "q17",
          "question": "The only way to record a new subject and its credit value in this design is to record a student enrolment. What anomaly is this?",
          "options": [
            {
              "key": "A",
              "text": "Insertion anomaly"
            },
            {
              "key": "B",
              "text": "Update anomaly"
            },
            {
              "key": "C",
              "text": "Deletion anomaly"
            },
            {
              "key": "D",
              "text": "Transitive dependency"
            }
          ],
          "answer": "A",
          "explanation": "The practical’s combined table has no independent place to record a new subject and its credits before anyone enrols.",
          "references": [
            {
              "label": "Anomalies practical, p. 2",
              "file": "reference/Oracle APEX/W2 Practical Anomalies Sep26.pdf",
              "page": 2
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Combined student–subject table — excerpt from the practical",
            "columns": [
              "SID",
              "SName",
              "SAddress",
              "SubjectOpted",
              "CreditValue"
            ],
            "rows": [
              [
                "401",
                "Adam",
                "Ipoh",
                "Computer",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Physics",
                "4"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Maths",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Biology",
                "4"
              ]
            ]
          }
        },
        {
          "id": "q18",
          "question": "Adam is the only student taking Computer. Deleting his enrolment also deletes the only record of its credit value. What anomaly is this?",
          "options": [
            {
              "key": "A",
              "text": "Insertion anomaly"
            },
            {
              "key": "B",
              "text": "Update anomaly"
            },
            {
              "key": "C",
              "text": "Deletion anomaly"
            },
            {
              "key": "D",
              "text": "Sorting problem"
            }
          ],
          "answer": "C",
          "explanation": "Adam’s row was the only record of the Computer subject’s credit value. Deleting the enrolment deletes that fact too.",
          "references": [
            {
              "label": "Anomalies practical, p. 2",
              "file": "reference/Oracle APEX/W2 Practical Anomalies Sep26.pdf",
              "page": 2
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Combined student–subject table — excerpt from the practical",
            "columns": [
              "SID",
              "SName",
              "SAddress",
              "SubjectOpted",
              "CreditValue"
            ],
            "rows": [
              [
                "401",
                "Adam",
                "Ipoh",
                "Computer",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Physics",
                "4"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Maths",
                "3"
              ],
              [
                "402",
                "Alex",
                "Lumut",
                "Biology",
                "4"
              ]
            ]
          }
        },
        {
          "id": "q19",
          "question": "How does the lecture represent these inventory items in 1NF?",
          "options": [
            {
              "key": "A",
              "text": "Store an item list in one cell"
            },
            {
              "key": "B",
              "text": "Use a separate row for each player–item pair"
            },
            {
              "key": "C",
              "text": "Add a numbered column for every item"
            },
            {
              "key": "D",
              "text": "Sort the values inside each cell"
            }
          ],
          "answer": "B",
          "explanation": "The slide puts Adam91’s arrows and rings in separate rows, with a single item and quantity in each row.",
          "references": [
            {
              "label": "Week 5 normalization, p. 17",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 17
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Before 1NF — repeating inventory items",
            "content": "Adam91 has 2 arrows and 4 rings. Suppose both item–quantity pairs are listed together in one player record."
          }
        },
        {
          "id": "q20",
          "question": "In the player inventory example, which attribute alone determines Player_rating?",
          "options": [
            {
              "key": "A",
              "text": "Item"
            },
            {
              "key": "B",
              "text": "Quantity"
            },
            {
              "key": "C",
              "text": "Player_rating and Item"
            },
            {
              "key": "D",
              "text": "Player_Id"
            }
          ],
          "answer": "D",
          "explanation": "Player_rating is determined by Player_Id alone, which is only one part of the composite key.",
          "references": [
            {
              "label": "Week 5 normalization, p. 24",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 24
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player inventory excerpt — PK (Player_Id, Item)",
            "columns": [
              "Player_Id",
              "Item",
              "Quantity",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "arrow",
                "2",
                "Intermediate"
              ],
              [
                "Adam91",
                "ring",
                "4",
                "Intermediate"
              ],
              [
                "Famini_hensem",
                "arrow",
                "5",
                "Advanced"
              ]
            ]
          }
        },
        {
          "id": "q21",
          "question": "Each row records a quantity for one player and one item. Which dependency uses the entire primary key to determine Quantity?",
          "options": [
            {
              "key": "A",
              "text": "Player_Id → Quantity"
            },
            {
              "key": "B",
              "text": "Item → Quantity"
            },
            {
              "key": "C",
              "text": " (Player_Id, Item) → Quantity"
            },
            {
              "key": "D",
              "text": "Player_rating → Quantity"
            }
          ],
          "answer": "C",
          "explanation": "Quantity depends on both the player and item: Adam91 has 2 arrows but 4 rings, and another player may have a different quantity of arrows.",
          "references": [
            {
              "label": "Week 5 normalization, p. 24",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 24
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player inventory excerpt — PK (Player_Id, Item)",
            "columns": [
              "Player_Id",
              "Item",
              "Quantity",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "arrow",
                "2",
                "Intermediate"
              ],
              [
                "Adam91",
                "ring",
                "4",
                "Intermediate"
              ],
              [
                "Famini_hensem",
                "arrow",
                "5",
                "Advanced"
              ]
            ]
          }
        },
        {
          "id": "q22",
          "question": "The inventory table has single values in its cells and primary key (Player_Id, Item). Player_rating depends only on Player_Id. What is its highest normal form?",
          "options": [
            {
              "key": "A",
              "text": "1NF"
            },
            {
              "key": "B",
              "text": "2NF"
            },
            {
              "key": "C",
              "text": "3NF"
            },
            {
              "key": "D",
              "text": "0NF"
            }
          ],
          "answer": "A",
          "explanation": "The table has separate, single-valued cells, but Player_rating depends on only part of the key. This prevents 2NF.",
          "references": [
            {
              "label": "Week 5 normalization, p. 24",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 24
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player inventory excerpt — PK (Player_Id, Item)",
            "columns": [
              "Player_Id",
              "Item",
              "Quantity",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "arrow",
                "2",
                "Intermediate"
              ],
              [
                "Adam91",
                "ring",
                "4",
                "Intermediate"
              ],
              [
                "Famini_hensem",
                "arrow",
                "5",
                "Advanced"
              ]
            ]
          }
        },
        {
          "id": "q23",
          "question": "Player_rating depends only on Player_Id, but Quantity depends on the entire key. Which design removes the partial dependency without losing either fact?",
          "options": [
            {
              "key": "A",
              "text": "Player(Player_Id, Quantity) and Inventory(Item, Player_rating)"
            },
            {
              "key": "B",
              "text": "Player(Player_Id, Player_rating) and Inventory(Player_Id, Item, Quantity)"
            },
            {
              "key": "C",
              "text": "Player(Player_Id, Item, Player_rating) only"
            },
            {
              "key": "D",
              "text": "Inventory(Player_Id, Item, Quantity) only"
            }
          ],
          "answer": "B",
          "explanation": "Player_rating moves to the Player table because it depends only on Player_Id. Quantity stays with the player–item pair.",
          "references": [
            {
              "label": "Week 5 normalization, p. 25",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 25
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player inventory excerpt — PK (Player_Id, Item)",
            "columns": [
              "Player_Id",
              "Item",
              "Quantity",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "arrow",
                "2",
                "Intermediate"
              ],
              [
                "Adam91",
                "ring",
                "4",
                "Intermediate"
              ],
              [
                "Famini_hensem",
                "arrow",
                "5",
                "Advanced"
              ]
            ]
          }
        },
        {
          "id": "q24",
          "question": "Player_Id determines Player_Skill_level, which determines Player_rating. What kind of dependency links Player_Id to Player_rating through Player_Skill_level?",
          "options": [
            {
              "key": "A",
              "text": "Full dependency on a composite key"
            },
            {
              "key": "B",
              "text": "Repeating group"
            },
            {
              "key": "C",
              "text": "Partial dependency"
            },
            {
              "key": "D",
              "text": "Transitive dependency"
            }
          ],
          "answer": "D",
          "explanation": "Player_Id determines the numeric skill level, and that level determines the rating label. The rating therefore depends on Player_Id indirectly. Beginner can correspond to more than one numeric skill level; the reverse dependency is not assumed.",
          "references": [
            {
              "label": "Week 5 normalization, p. 29",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 29
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player example — numeric skill levels and rating labels",
            "columns": [
              "Player_Id",
              "Player_Skill_level",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "4",
                "Intermediate"
              ],
              [
                "Jinny1921",
                "3",
                "Beginner"
              ],
              [
                "Famini_hensem",
                "8",
                "Advanced"
              ],
              [
                "mai11",
                "1",
                "Beginner"
              ]
            ]
          }
        },
        {
          "id": "q25",
          "question": "Each player has one skill level, and each skill level determines the rating. Which design removes that transitive dependency while retaining the link?",
          "options": [
            {
              "key": "A",
              "text": "Player(Player_Id, Player_Skill_level) and Skill_Level(Player_Skill_level, Player_rating)"
            },
            {
              "key": "B",
              "text": "Player(Player_Id, Player_rating) only"
            },
            {
              "key": "C",
              "text": "Player(Player_Id) and Skill_Level(Player_Skill_level, Player_rating) with no link"
            },
            {
              "key": "D",
              "text": "Keep all three attributes together in Player"
            }
          ],
          "answer": "A",
          "explanation": "The player keeps their skill level. The rating is stored with that skill level in a separate table.",
          "references": [
            {
              "label": "Week 5 normalization, p. 30",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 30
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Player example — numeric skill levels and rating labels",
            "columns": [
              "Player_Id",
              "Player_Skill_level",
              "Player_rating"
            ],
            "rows": [
              [
                "Adam91",
                "4",
                "Intermediate"
              ],
              [
                "Jinny1921",
                "3",
                "Beginner"
              ],
              [
                "Famini_hensem",
                "8",
                "Advanced"
              ],
              [
                "mai11",
                "1",
                "Beginner"
              ]
            ]
          }
        }
      ],
      "references": [
        {
          "label": "Anomalies practical, p. 2",
          "file": "reference/Oracle APEX/W2 Practical Anomalies Sep26.pdf",
          "page": 2
        },
        {
          "label": "Week 5 normalization, p. 17",
          "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
          "page": 17
        },
        {
          "label": "Week 5 normalization, p. 24",
          "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
          "page": 24
        },
        {
          "label": "Week 5 normalization, p. 25",
          "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
          "page": 25
        },
        {
          "label": "Week 5 normalization, p. 29",
          "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
          "page": 29
        },
        {
          "label": "Week 5 normalization, p. 30",
          "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
          "page": 30
        }
      ],
      "subject": "SQL"
    },
    {
      "id": "sec-4",
      "code": "4",
      "title": "4. Oracle SQL filtering, joins and keys",
      "description": "Oracle SQL joins and row filtering in the order shown in the Week 7 lecture.",
      "items": [
        {
          "id": "q29",
          "question": "Which ON condition matches each student to the sport with the same sportNO, using se for student_enroll and sp for sport?",
          "options": [
            {
              "key": "A",
              "text": "se.sportNO = sp.sportNO"
            },
            {
              "key": "B",
              "text": "se.SID = sp.sportNO"
            },
            {
              "key": "C",
              "text": "se.sportNO = se.sportNO"
            },
            {
              "key": "D",
              "text": "se.SID = se.SID"
            }
          ],
          "answer": "A",
          "explanation": "The slide matches the sport number in the student table to the sport number in SPORT.",
          "references": [
            {
              "label": "Week 7 SQL, p. 9",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 9
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Join inputs",
            "content": "student_enroll se (SID, SNAME, sportNO); sport sp (sportNO, sportNAME). Students are assigned sports by sport number."
          }
        },
        {
          "id": "q30",
          "question": "How many rows does an INNER JOIN on student_enroll.sportNO = sport.sportNO return, without any additional filters?",
          "options": [
            {
              "key": "A",
              "text": "6"
            },
            {
              "key": "B",
              "text": "10"
            },
            {
              "key": "C",
              "text": "8"
            },
            {
              "key": "D",
              "text": "13"
            }
          ],
          "answer": "C",
          "explanation": "The join returns one row per matched student: 2 for swimming, 3 for badminton and 3 for esport, for 8 rows. The two NULL sport numbers do not match, and sports with no students add no rows.",
          "references": [
            {
              "label": "Week 7 SQL, p. 9",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 9
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Student assignments summarised from the Week 7 example",
            "columns": [
              "sportNO",
              "Sport name",
              "Student count"
            ],
            "rows": [
              [
                "1",
                "swimming",
                "2"
              ],
              [
                "2",
                "badminton",
                "3"
              ],
              [
                "3",
                "esport",
                "3"
              ],
              [
                "4",
                "spelunking",
                "0"
              ],
              [
                "5",
                "pool",
                "0"
              ],
              [
                "6",
                "fencing",
                "0"
              ],
              [
                "NULL",
                "No matching sport",
                "2"
              ]
            ]
          }
        },
        {
          "id": "q31",
          "question": "What does student_enroll LEFT JOIN sport on sportNO return before any additional filtering?",
          "options": [
            {
              "key": "A",
              "text": "Eight assigned students"
            },
            {
              "key": "B",
              "text": "All ten students, with NULL sport names for two"
            },
            {
              "key": "C",
              "text": "Eight assigned students plus three unused sports"
            },
            {
              "key": "D",
              "text": "One row per sport"
            }
          ],
          "answer": "B",
          "explanation": "The result retains all student rows, including the two whose sport name is missing.",
          "references": [
            {
              "label": "Week 7 SQL, p. 10",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 10
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Student assignments summarised from the Week 7 example",
            "columns": [
              "sportNO",
              "Sport name",
              "Student count"
            ],
            "rows": [
              [
                "1",
                "swimming",
                "2"
              ],
              [
                "2",
                "badminton",
                "3"
              ],
              [
                "3",
                "esport",
                "3"
              ],
              [
                "4",
                "spelunking",
                "0"
              ],
              [
                "5",
                "pool",
                "0"
              ],
              [
                "6",
                "fencing",
                "0"
              ],
              [
                "NULL",
                "No matching sport",
                "2"
              ]
            ]
          }
        },
        {
          "id": "q32",
          "question": "Which join on sportNO keeps all sports, including sports with no students, but drops unassigned students when student_enroll is on the left?",
          "options": [
            {
              "key": "A",
              "text": "RIGHT JOIN"
            },
            {
              "key": "B",
              "text": "LEFT JOIN"
            },
            {
              "key": "C",
              "text": "INNER JOIN"
            },
            {
              "key": "D",
              "text": "FULL OUTER JOIN"
            }
          ],
          "answer": "A",
          "explanation": "SPORT is on the right. The right join keeps sports even when no student is enrolled.",
          "references": [
            {
              "label": "Week 7 SQL, p. 11",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 11
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Student assignments summarised from the Week 7 example",
            "columns": [
              "sportNO",
              "Sport name",
              "Student count"
            ],
            "rows": [
              [
                "1",
                "swimming",
                "2"
              ],
              [
                "2",
                "badminton",
                "3"
              ],
              [
                "3",
                "esport",
                "3"
              ],
              [
                "4",
                "spelunking",
                "0"
              ],
              [
                "5",
                "pool",
                "0"
              ],
              [
                "6",
                "fencing",
                "0"
              ],
              [
                "NULL",
                "No matching sport",
                "2"
              ]
            ]
          }
        },
        {
          "id": "q33",
          "question": "Which rows does a FULL OUTER JOIN preserve?",
          "options": [
            {
              "key": "A",
              "text": "Matched rows only"
            },
            {
              "key": "B",
              "text": "Matched rows and unmatched left rows only"
            },
            {
              "key": "C",
              "text": "Matched rows and unmatched right rows only"
            },
            {
              "key": "D",
              "text": "Matched rows and unmatched rows from both sides"
            }
          ],
          "answer": "D",
          "explanation": "A full outer join keeps matched rows and unmatched rows from both tables.",
          "references": [
            {
              "label": "Week 7 SQL, p. 7",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 7
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q36",
          "question": "What does this query retrieve?",
          "options": [
            {
              "key": "A",
              "text": "Only the price column"
            },
            {
              "key": "B",
              "text": "All rows and all columns"
            },
            {
              "key": "C",
              "text": "Only rows priced below 2.00"
            },
            {
              "key": "D",
              "text": "Only the row with P_CODE 311452"
            }
          ],
          "answer": "B",
          "explanation": "The slide uses SELECT * FROM products to retrieve all rows and all columns.",
          "references": [
            {
              "label": "Week 7 SQL, p. 14",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 14
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Query from the slide",
            "content": "SELECT * FROM products;"
          }
        },
        {
          "id": "q34",
          "question": "The products table has a price column. Which filter retrieves rows priced strictly below 2.00?",
          "options": [
            {
              "key": "A",
              "text": "WHERE price > 2.00"
            },
            {
              "key": "B",
              "text": "WHERE price <= 2.00"
            },
            {
              "key": "C",
              "text": "WHERE price < 2.00"
            },
            {
              "key": "D",
              "text": "WHERE price = 2.00"
            }
          ],
          "answer": "C",
          "explanation": "The slide uses WHERE price < 2.00 to select products priced below 2.00. The strict inequality excludes 2.00 itself.",
          "references": [
            {
              "label": "Week 7 SQL, p. 14",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 14
            }
          ],
          "referenceLabel": "Review source"
        },
        {
          "id": "q27",
          "question": "Which SQL operator can replace prod_price >= 50 AND prod_price <= 100?",
          "options": [
            {
              "key": "A",
              "text": "LIKE"
            },
            {
              "key": "B",
              "text": "BETWEEN"
            },
            {
              "key": "C",
              "text": "NOT BETWEEN"
            },
            {
              "key": "D",
              "text": "<>"
            }
          ],
          "answer": "B",
          "explanation": "BETWEEN expresses an inclusive range: values equal to the lower or upper limit are included.",
          "references": [
            {
              "label": "Week 7 SQL, p. 20",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 20
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "text",
            "title": "Range filter from the slide",
            "content": "The product table has a prod_price column. The range starts at 50 and ends at 100, including both limits."
          }
        },
        {
          "id": "q28",
          "question": "Which Oracle SQL WHERE condition matches the product name SMALL WIDGET exactly?",
          "options": [
            {
              "key": "A",
              "text": "prod_name <> 'SMALL WIDGET'"
            },
            {
              "key": "B",
              "text": "prod_name = SMALL WIDGET"
            },
            {
              "key": "C",
              "text": "prod_name IS NULL"
            },
            {
              "key": "D",
              "text": "prod_name = 'SMALL WIDGET'"
            }
          ],
          "answer": "D",
          "explanation": "The slide uses = for an exact text match and encloses the text literal SMALL WIDGET in single quotes.",
          "references": [
            {
              "label": "Week 7 SQL, p. 24",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 24
            }
          ],
          "referenceLabel": "Review source",
          "context": {
            "type": "table",
            "title": "Product row shown in the lecture result",
            "columns": [
              "PROD_NAME",
              "PROD_PRICE",
              "PROD_COLOR"
            ],
            "rows": [
              [
                "SMALL WIDGET",
                "99.9",
                "RED"
              ]
            ]
          }
        }
      ],
      "references": [
        {
          "label": "Week 7 SQL, p. 9",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 9
        },
        {
          "label": "Week 7 SQL, p. 10",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 10
        },
        {
          "label": "Week 7 SQL, p. 11",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 11
        },
        {
          "label": "Week 7 SQL, p. 7",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 7
        },
        {
          "label": "Week 7 SQL, p. 14",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 14
        },
        {
          "label": "Week 7 SQL, p. 20",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 20
        },
        {
          "label": "Week 7 SQL, p. 24",
          "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
          "page": 24
        }
      ],
      "subject": "SQL"
    },
    {
      "id": "sec-5",
      "code": "5",
      "title": "5. Draw the Mini Library ERD",
      "type": "practical-exercise",
      "description": "Adapted from Week 4 Practical, page 1. Complete this crow’s-foot modeling exercise, then reveal the reference solution below.",
      "brief": [
        "Draw a crow’s-foot ERD without answer choices. Include attributes, primary and foreign keys, relationship verbs, and minimum and maximum participation at both ends.",
        "Every member has a unique Member ID and may have zero or many loans. Each loan belongs to exactly one member. Every book title has a unique Book ID and one or more physical copies. Each copy has its own Copy ID and belongs to exactly one title. Every loan refers to one physical copy. A copy may be loaned many times over its lifetime. Assume a new copy may have no loan history. Record borrowed, due and return dates; return date is empty until the copy is returned.",
        "Each physical copy may have at most one active loan at a time, and each member may borrow at most three physical copies at the same time. A loan is active while its return date is empty. Below your ERD, explain why returned loans do not count towards either limit, even though their records remain in the database."
      ],
      "solution": {
        "title": "Reveal model ERD",
        "diagram": "MEMBER       ||────────o{  LOAN       records\nBOOK_TITLE   ||────────|{  BOOK_COPY  has\nBOOK_COPY    ||────────o{  LOAN       appears in",
        "legend": "|| exactly one; o{ zero or many; |{ one or many. Read the marks at the opposite end from the entity you start with.",
        "entities": [
          "MEMBER: MemberID (PK).",
          "BOOK_TITLE: BookID (PK).",
          "BOOK_COPY: CopyID (PK), BookID (FK, required).",
          "LOAN: LoanID (PK; added for this model), MemberID and CopyID (FKs, required), BorrowDate, DueDate, ReturnDate (nullable)."
        ],
        "activeLoanLimits": "A copy may have at most one active loan and cannot be borrowed while already on loan. A member may borrow at most three copies at once. ReturnDate stays empty until the copy is returned.",
        "references": "Week 4 Practical ERD, p. 1: Mini Library business rules BR1–BR10. Week 3 ER modelling, p. 4: crow’s-foot notation. The practical gives the rules, not a completed diagram; LoanID is a model choice."
      },
      "references": [
        {
          "label": "Week 4 ERD practical, p. 1",
          "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
          "page": 1
        },
        {
          "label": "Week 3 ER modelling, p. 4",
          "file": "reference/Oracle APEX/Week 3 - Entity Relationship Modelling 14 Oct 2026.pdf",
          "page": 4
        }
      ],
      "subject": "SQL"
    },
    {
      "id": "sec-mix-01",
      "code": "6",
      "title": "Mix Quiz 01 — Core Concepts",
      "description": "Mixed revision: relational rules, ER modelling and keys, normalisation, and SQL.",
      "items": [
        {
          "question": "The Mini Library's LOAN table keeps both current and returned loans. A loan is active when ReturnDate is NULL. The library limits how many physical copies each member can have on loan at the same time. Which LOAN rows should count towards the limit for a particular member?",
          "options": [
            {
              "key": "A",
              "text": "Rows for that member with ReturnDate IS NULL"
            },
            {
              "key": "B",
              "text": "All rows for that member, regardless of ReturnDate"
            },
            {
              "key": "C",
              "text": "Rows for any member with ReturnDate IS NULL"
            },
            {
              "key": "D",
              "text": "All LOAN rows, regardless of member or ReturnDate"
            }
          ],
          "answer": "A",
          "explanation": "The limit applies only to the particular member's current loans. Filtering by member excludes other members' loans, and ReturnDate IS NULL excludes loans that have already been returned.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 Practical ERD pt2 Oxt26, p. 1",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 1
            }
          ],
          "id": "mix01-q01"
        },
        {
          "question": "In the bookstore ERD, each order item refers to one order and one book. Which pair of references belongs in ORDER_ITEMS?",
          "options": [
            {
              "key": "A",
              "text": "User_ID and Author_ID"
            },
            {
              "key": "B",
              "text": "Book_ID and Author_ID"
            },
            {
              "key": "C",
              "text": "Order_ID and Book_ID"
            },
            {
              "key": "D",
              "text": "Order_ID and User_ID"
            }
          ],
          "answer": "C",
          "explanation": "The two references connect the order item to the order it belongs to and the book it records.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "WEEK 3 ERD Sep26, p. 3",
              "file": "reference/Oracle APEX/WEEK 3 ERD Sep26.pdf",
              "page": 3
            }
          ],
          "id": "mix01-q02"
        },
        {
          "question": "SPORT contains sport numbers 1 and 2. STUDENT_ENROLL contains (SID 10, sportNO 1) and (SID 11, sportNO NULL). What does a FULL OUTER JOIN on sportNO return?",
          "options": [
            {
              "key": "A",
              "text": "Only the match for sport 1"
            },
            {
              "key": "B",
              "text": "The match and SID 11 only"
            },
            {
              "key": "C",
              "text": "The match and sport 2 only"
            },
            {
              "key": "D",
              "text": "The match, SID 11 without a sport, and sport 2 without a student"
            }
          ],
          "answer": "D",
          "explanation": "A full outer join includes the match and both unmatched rows, filling missing columns with NULL.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 7 - SQL Joins and Data Filtering 11Nov26, p. 12",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 12
            }
          ],
          "id": "mix01-q03"
        },
        {
          "question": "The Week 4 example records Biology 2 only in Susan Johnson’s student row. Which design lets the school delete Susan’s record without losing Biology 2?",
          "options": [
            {
              "key": "A",
              "text": "Store classes separately and link students to classes"
            },
            {
              "key": "B",
              "text": "Sort the combined table by class"
            },
            {
              "key": "C",
              "text": "Rename the class before deleting Susan"
            },
            {
              "key": "D",
              "text": "Store the class twice in Susan’s row"
            }
          ],
          "answer": "A",
          "explanation": "Keeping classes independently means removing a student does not remove the only record of the class.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 - Normalization of Database Table 21 Oct 26, p. 11",
              "file": "reference/Oracle APEX/Week 4 - Normalization of Database Table 21 Oct 26.pdf",
              "page": 11
            }
          ],
          "id": "mix01-q04"
        },
        {
          "question": "A travel booking already has a payment transaction. The agency requires exactly one associated payment transaction per booking. Which action violates this rule?",
          "options": [
            {
              "key": "A",
              "text": "Keeping the existing payment"
            },
            {
              "key": "B",
              "text": "Adding a second payment while keeping the first"
            },
            {
              "key": "C",
              "text": "Looking up the linked payment"
            },
            {
              "key": "D",
              "text": "Correcting a detail on the existing payment"
            }
          ],
          "answer": "B",
          "explanation": "A second associated transaction would give the booking two payments.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer, p. 11",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 11
            }
          ],
          "id": "mix01-q05"
        },
        {
          "question": "A child entity cannot exist without its parent, and its primary key includes the parent’s key. How does the Week 3 lecture classify the child?",
          "options": [
            {
              "key": "A",
              "text": "Strong entity"
            },
            {
              "key": "B",
              "text": "Derived attribute"
            },
            {
              "key": "C",
              "text": "Weak entity"
            },
            {
              "key": "D",
              "text": "Alternate key"
            }
          ],
          "answer": "C",
          "explanation": "The weak entity is existence-dependent and its key is partly or wholly derived from its parent.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 3 - Entity Relationship Modelling 14 Oct 2026, p. 17",
              "file": "reference/Oracle APEX/Week 3 - Entity Relationship Modelling 14 Oct 2026.pdf",
              "page": 17
            }
          ],
          "id": "mix01-q06"
        },
        {
          "question": "A 1NF inventory table has primary key (Player_Id, Item) and only one non-key attribute, Quantity. Quantity requires both key columns. Which conclusion follows?",
          "options": [
            {
              "key": "A",
              "text": "Quantity is a repeating group"
            },
            {
              "key": "B",
              "text": "Item alone is the primary key"
            },
            {
              "key": "C",
              "text": "Quantity has a partial dependency"
            },
            {
              "key": "D",
              "text": "The table meets the 2NF requirement"
            }
          ],
          "answer": "D",
          "explanation": "The non-key attribute depends on the entire key, so there is no partial dependency.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 5 - Normalization of Database Table  28 Oct 26, p. 25",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 25
            }
          ],
          "id": "mix01-q07"
        },
        {
          "question": "In FROM club c, what does c mean in WHERE c.clubname = 'pool'?",
          "options": [
            {
              "key": "A",
              "text": "An alias for the club table"
            },
            {
              "key": "B",
              "text": "A new database table"
            },
            {
              "key": "C",
              "text": "An alias for the literal pool"
            },
            {
              "key": "D",
              "text": "A second filter condition"
            }
          ],
          "answer": "A",
          "explanation": "The alias c is a short name for club within the query and qualifies clubname.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 7 - SQL Joins and Data Filtering 11Nov26, p. 5",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 5
            }
          ],
          "id": "mix01-q08"
        },
        {
          "question": "The Mini Library allows each physical copy to have only one active loan at a time. Copy C01 is on loan, and its ReturnDate is empty because it has not been returned. Can another member borrow that same physical copy now?",
          "options": [
            {
              "key": "A",
              "text": "Yes, because the borrower is different"
            },
            {
              "key": "B",
              "text": "No, because C01 already has an active loan"
            },
            {
              "key": "C",
              "text": "Yes, because the title may have other copies"
            },
            {
              "key": "D",
              "text": "No, because a physical copy can only be borrowed once"
            }
          ],
          "answer": "B",
          "explanation": "C01 has not been returned, so its loan is still active. The limit applies to the physical copy, regardless of who wants to borrow it. Another copy of the same title might be available, but C01 cannot be lent again until it is returned.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 Practical ERD pt2 Oxt26, p. 1",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 1
            }
          ],
          "id": "mix01-q09"
        },
        {
          "question": "A design is already in 2NF. A non-key column B determines another non-key column C, and the primary key A determines B. What change follows the 3NF conversion shown in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Repeat C in more rows"
            },
            {
              "key": "B",
              "text": "Make A and C a repeating group"
            },
            {
              "key": "C",
              "text": "Store C with its determinant B in a separate table and retain B as the link"
            },
            {
              "key": "D",
              "text": "Remove B and C without preserving their values"
            }
          ],
          "answer": "C",
          "explanation": "The dependency A → B → C is indirect. Moving C with B keeps the fact with its determinant.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 - Normalization of Database Table 21 Oct 26, p. 33",
              "file": "reference/Oracle APEX/Week 4 - Normalization of Database Table 21 Oct 26.pdf",
              "page": 33
            }
          ],
          "id": "mix01-q10"
        }
      ],
      "references": [],
      "subject": "SQL"
    },
    {
      "id": "sec-mix-02",
      "code": "7",
      "title": "Mix Quiz 02 — Applied Practice",
      "description": "Mixed revision: relational rules, ER modelling and keys, normalisation, and SQL.",
      "items": [
        {
          "question": "A university tracks attendance separately for each student in each course. A student can enrol in several courses, and a course can have many students. The database stores one ENROLMENT row for each student–course pair. The university stores one attendance percentage per student per course. Which table should store AttendancePercentage?",
          "options": [
            {
              "key": "A",
              "text": "STUDENT"
            },
            {
              "key": "B",
              "text": "COURSE"
            },
            {
              "key": "C",
              "text": "DEPARTMENT"
            },
            {
              "key": "D",
              "text": "ENROLMENT"
            }
          ],
          "answer": "D",
          "explanation": "AttendancePercentage belongs in ENROLMENT because it describes one student in one course. A student can have different attendance percentages in different courses, and students in the same course can have different percentages. Neither STUDENT nor COURSE identifies the student–course pair.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer, p. 15",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 15
            }
          ],
          "id": "mix02-q01"
        },
        {
          "question": "A bookstore user has already reviewed a book. The REVIEWS primary key is (User_ID, Book_ID). What prevents that user from adding a second review for the same book?",
          "options": [
            {
              "key": "A",
              "text": "The same key pair would be repeated"
            },
            {
              "key": "B",
              "text": "The user ID can never appear in another review"
            },
            {
              "key": "C",
              "text": "The book ID can never appear in another review"
            },
            {
              "key": "D",
              "text": "All reviews must have the same date"
            }
          ],
          "answer": "A",
          "explanation": "The pair must be unique. Either ID may appear again with a different partner.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "WEEK 3 ERD Sep26, p. 4",
              "file": "reference/Oracle APEX/WEEK 3 ERD Sep26.pdf",
              "page": 4
            }
          ],
          "id": "mix02-q02"
        },
        {
          "question": "STUDENT_ENROLL has SID 21 with sportNO 1 and SID 34 with sportNO NULL. SPORT has (1, swimming). With students on the left, what sport name accompanies SID 34 after LEFT JOIN on sportNO?",
          "options": [
            {
              "key": "A",
              "text": "swimming"
            },
            {
              "key": "B",
              "text": "NULL"
            },
            {
              "key": "C",
              "text": "The string 34"
            },
            {
              "key": "D",
              "text": "SID 34 is omitted"
            }
          ],
          "answer": "B",
          "explanation": "The left row is retained, but there is no matching sport row to supply a name.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 7 - SQL Joins and Data Filtering 11Nov26, p. 10",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 10
            }
          ],
          "id": "mix02-q03"
        },
        {
          "question": "Biology 1 appears in several records in a combined student–class table. The school renames it, but one occurrence is missed. Which symptom shows the update anomaly?",
          "options": [
            {
              "key": "A",
              "text": "A new class cannot be inserted"
            },
            {
              "key": "B",
              "text": "Deleting a student removes the class"
            },
            {
              "key": "C",
              "text": "The same class now has inconsistent names"
            },
            {
              "key": "D",
              "text": "The table is sorted by student"
            }
          ],
          "answer": "C",
          "explanation": "Only some copies of the same fact were changed, leaving two names for Biology 1.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 - Normalization of Database Table 21 Oct 26, p. 10",
              "file": "reference/Oracle APEX/Week 4 - Normalization of Database Table 21 Oct 26.pdf",
              "page": 10
            }
          ],
          "id": "mix02-q04"
        },
        {
          "question": "The Mini Café buys the same ingredient from different suppliers at different prices. Which record should hold the supplier-specific price?",
          "options": [
            {
              "key": "A",
              "text": "Ingredient alone"
            },
            {
              "key": "B",
              "text": "Supplier alone"
            },
            {
              "key": "C",
              "text": "Menu category"
            },
            {
              "key": "D",
              "text": "The supplier–ingredient association"
            }
          ],
          "answer": "D",
          "explanation": "The price belongs to the arrangement between a specific supplier and a specific ingredient.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 Practical ERD pt2 Oxt26, p. 2",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 2
            }
          ],
          "id": "mix02-q05"
        },
        {
          "question": "Each travel agency review must link to exactly one customer and exactly one booking. Which proposed review can be saved?",
          "options": [
            {
              "key": "A",
              "text": "One customer and one booking"
            },
            {
              "key": "B",
              "text": "One customer and several bookings"
            },
            {
              "key": "C",
              "text": "Several customers and one booking"
            },
            {
              "key": "D",
              "text": "One booking and no customer"
            }
          ],
          "answer": "A",
          "explanation": "The case specifies one customer and one booking for each review.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer, p. 11",
              "file": "reference/Oracle APEX/Week 2 - Data Model & Relational Database Model 7 Oct 2026 StuVer.pdf",
              "page": 11
            }
          ],
          "id": "mix02-q06"
        },
        {
          "question": "A numeric height column contains the entry “between 168 and 171”. In the lecture’s 1NF height example, what is wrong with that entry?",
          "options": [
            {
              "key": "A",
              "text": "It repeats a primary key"
            },
            {
              "key": "B",
              "text": "It is a text range rather than a single numeric height"
            },
            {
              "key": "C",
              "text": "It should be sorted first"
            },
            {
              "key": "D",
              "text": "It creates a foreign-key relationship"
            }
          ],
          "answer": "B",
          "explanation": "The numeric column is for individual numeric heights, not a textual range.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 5 - Normalization of Database Table  28 Oct 26, p. 11",
              "file": "reference/Oracle APEX/Week 5 - Normalization of Database Table  28 Oct 26.pdf",
              "page": 11
            }
          ],
          "id": "mix02-q07"
        },
        {
          "question": "Using the input rows and query shown, which result row set is returned?",
          "options": [
            {
              "key": "A",
              "text": "(101, Aisha, swimming) only"
            },
            {
              "key": "B",
              "text": "(101, Aisha, swimming) and (102, Ben, badminton)"
            },
            {
              "key": "C",
              "text": "(102, Ben, badminton) only"
            },
            {
              "key": "D",
              "text": "(101, Aisha, swimming) and (103, Chen, NULL)"
            }
          ],
          "answer": "A",
          "explanation": "The INNER JOIN first keeps only rows whose sportNO matches a SPORT row, so Chen is excluded. The WHERE condition then keeps only the swimming match, so Ben's badminton row is excluded.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 7 SQL inner join, p. 9",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 9
            },
            {
              "label": "Week 7 SQL row filtering, p. 14",
              "file": "reference/Oracle APEX/Week 7 - SQL Joins and Data Filtering 11Nov26.pdf",
              "page": 14
            }
          ],
          "id": "mix02-q08",
          "context": {
            "type": "text",
            "title": "Student sport query input and SQL",
            "content": "student_enroll(SID, SNAME, sportNO): (101, Aisha, 1); (102, Ben, 2); (103, Chen, NULL). sport(sportNO, sportNAME): (1, swimming); (2, badminton). Query: SELECT se.SID, se.SNAME, sp.sportNAME FROM student_enroll se INNER JOIN sport sp ON se.sportNO = sp.sportNO WHERE sp.sportNAME = 'swimming';"
          }
        },
        {
          "question": "The Week 4 process converts a table from 1NF to 2NF. A non-key attribute depends on just one column of a two-column primary key. What should happen to that attribute?",
          "options": [
            {
              "key": "A",
              "text": "Leave it because all cells are atomic"
            },
            {
              "key": "B",
              "text": "Remove the key that really determines it"
            },
            {
              "key": "C",
              "text": "Duplicate it in every matching row"
            },
            {
              "key": "D",
              "text": "Move it to a table keyed by the column that determines it"
            }
          ],
          "answer": "D",
          "explanation": "2NF removes partial dependencies by separating the attribute with the part of the key that determines it.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 - Normalization of Database Table 21 Oct 26, p. 30",
              "file": "reference/Oracle APEX/Week 4 - Normalization of Database Table 21 Oct 26.pdf",
              "page": 30
            }
          ],
          "id": "mix02-q09"
        },
        {
          "question": "In the Mini Library, each title has one or more physical copies, and each physical copy belongs to exactly one title. Which pair of crow’s-foot multiplicities represents these rules, in this order: copies per title; titles per copy?",
          "options": [
            {
              "key": "A",
              "text": "1..*; 1..1"
            },
            {
              "key": "B",
              "text": "0..*; 1..1"
            },
            {
              "key": "C",
              "text": "1..*; 0..1"
            },
            {
              "key": "D",
              "text": "1..1; 1..*"
            }
          ],
          "answer": "A",
          "explanation": "A title must be related to one or more copies, so copies per title is 1..*. Each physical copy belongs to exactly one title, so titles per copy is 1..1.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Week 4 Practical ERD pt2 Oxt26, p. 1",
              "file": "reference/Oracle APEX/Week 4 Practical ERD pt2 Oxt26.pdf",
              "page": 1
            }
          ],
          "id": "mix02-q10"
        }
      ],
      "references": [],
      "subject": "SQL"
    },
    {
      "id": "sec-mix-03",
      "code": "8",
      "title": "Mix Quiz 03 — Normalisation and Oracle SQL Practical",
      "description": "Applied practice in normalisation, keys, Oracle constraints, datatypes and row filtering.",
      "items": [
        {
          "id": "mix03-q01",
          "question": "Mary has two results for MT02: grade F in semester 1 and grade C in semester 3. Assume a student can have at most one result per subject per semester. Which composite key identifies each result?",
          "options": [
            {
              "key": "A",
              "text": "StudentID, SubjectCode"
            },
            {
              "key": "B",
              "text": "StudentID, SubjectCode, Semester"
            },
            {
              "key": "C",
              "text": "SubjectCode, Semester"
            },
            {
              "key": "D",
              "text": "StudentID, Semester"
            }
          ],
          "answer": "B",
          "explanation": "The same student–subject pair can recur. Semester distinguishes attempts, while both IDs identify whose result and which subject.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W5&6_Normalization_Oct26, p. 4",
              "file": "reference/Oracle APEX/W5&6_Normalization_Oct26.pdf",
              "page": 4
            }
          ]
        },
        {
          "id": "mix03-q02",
          "question": "PERSONS has primary key PersonID and contains only P01. ORDERS has a foreign key PersonID referencing PERSONS. Which proposed non-NULL PersonID can be inserted into an otherwise valid order?",
          "options": [
            {
              "key": "A",
              "text": "P02"
            },
            {
              "key": "B",
              "text": "P03"
            },
            {
              "key": "C",
              "text": "P01"
            },
            {
              "key": "D",
              "text": "P04"
            }
          ],
          "answer": "C",
          "explanation": "A non-NULL foreign key must match an existing parent key; only P01 exists.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W7 SQL_intro Sep 2026, p. 7",
              "file": "reference/Oracle APEX/W7 SQL_intro Sep 2026.pdf",
              "page": 7
            }
          ]
        },
        {
          "id": "mix03-q03",
          "question": "Tweedy (PetID 519) received procedures 20 and 12 on 30 April 2021. A report stores one row per procedure performed. Why is (PetID, VisitDate) not a valid primary key for this report?",
          "options": [
            {
              "key": "A",
              "text": "Both rows share that pair"
            },
            {
              "key": "B",
              "text": "Both rows have different dates"
            },
            {
              "key": "C",
              "text": "Both rows have different pet IDs"
            },
            {
              "key": "D",
              "text": "The pair includes the procedure code"
            }
          ],
          "answer": "A",
          "explanation": "The pet and date repeat even though the procedures differ, so the pair does not uniquely identify a row.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W5&6_Normalization_Oct26, p. 2",
              "file": "reference/Oracle APEX/W5&6_Normalization_Oct26.pdf",
              "page": 2
            }
          ]
        },
        {
          "id": "mix03-q04",
          "question": "PRODUCT contains B-100 (quantity 10), S-201 (300), N-122 (400) and B-101 (50). Which IDs remain after DELETE FROM product WHERE quantity > 280?",
          "options": [
            {
              "key": "A",
              "text": "S-201 and N-122"
            },
            {
              "key": "B",
              "text": "B-100 and S-201"
            },
            {
              "key": "C",
              "text": "N-122 and B-101"
            },
            {
              "key": "D",
              "text": "B-100 and B-101"
            }
          ],
          "answer": "D",
          "explanation": "DELETE removes the rows that satisfy the filter. Quantities 10 and 50 do not satisfy it, so their rows remain.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W7 SQL_intro Sep 2026, p. 6",
              "file": "reference/Oracle APEX/W7 SQL_intro Sep 2026.pdf",
              "page": 6
            }
          ]
        },
        {
          "id": "mix03-q05",
          "question": "COURSE(CID, CName, School, SCEXT) has primary key CID. Each course belongs to one school, and each school has one extension (SCEXT). Which decomposition preserves all facts and removes the transitive dependency?",
          "options": [
            {
              "key": "A",
              "text": "COURSE(CID, CName, SCEXT); SCHOOL(School)"
            },
            {
              "key": "B",
              "text": "COURSE(CID, CName, School); SCHOOL(School, SCEXT)"
            },
            {
              "key": "C",
              "text": "COURSE(CID, School, SCEXT); SCHOOL(School, CName)"
            },
            {
              "key": "D",
              "text": "COURSE(CID, CName); SCHOOL(School, SCEXT)"
            }
          ],
          "answer": "B",
          "explanation": "School determines SCEXT. Keeping School in COURSE preserves the link, while storing SCEXT in SCHOOL removes the indirect dependency from COURSE.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W5&6_Normalization_Oct26, p. 2",
              "file": "reference/Oracle APEX/W5&6_Normalization_Oct26.pdf",
              "page": 2
            }
          ]
        },
        {
          "id": "mix03-q06",
          "question": "In the PERSONS table, Age has CHECK (Age >= 0 AND Age <= 120) and NOT NULL. With all other columns valid, which Age is accepted?",
          "options": [
            {
              "key": "A",
              "text": "NULL"
            },
            {
              "key": "B",
              "text": "-1"
            },
            {
              "key": "C",
              "text": "120"
            },
            {
              "key": "D",
              "text": "121"
            }
          ],
          "answer": "C",
          "explanation": "120 meets the inclusive upper bound. NULL violates NOT NULL, and −1 and 121 are outside the allowed range.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W7 SQL_intro Sep 2026, p. 7",
              "file": "reference/Oracle APEX/W7 SQL_intro Sep 2026.pdf",
              "page": 7
            }
          ]
        },
        {
          "id": "mix03-q07",
          "question": "Each product has one price regardless of colour. Product 1 costs 15.99 and comes in red and green. Which design stores each colour separately without duplicating the product price?",
          "options": [
            {
              "key": "A",
              "text": "PRODUCT(ProductID, Price) and PRODUCT_COLOUR(ProductID, Colour)"
            },
            {
              "key": "B",
              "text": "PRODUCT(ProductID, ColourList, Price)"
            },
            {
              "key": "C",
              "text": "PRODUCT(ProductID, Colour1, Colour2, Price)"
            },
            {
              "key": "D",
              "text": "PRODUCT(ProductID, Colour, Price), one row per colour"
            }
          ],
          "answer": "A",
          "explanation": "Store the price once per product and one colour per PRODUCT_COLOUR row. A list or numbered columns keep a repeating group; a flat row per colour repeats the price.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W5&6_Normalization_Oct26, p. 4",
              "file": "reference/Oracle APEX/W5&6_Normalization_Oct26.pdf",
              "page": 4
            }
          ]
        },
        {
          "id": "mix03-q08",
          "question": "POSTS has primary key PostID and CATEGORIES has primary key CategoryID. PostCategories(PostID, CategoryID) allows many categories per post and many posts per category, but no duplicate pair. Which constraints implement these rules?",
          "options": [
            {
              "key": "A",
              "text": "A primary key on PostID and a foreign key on CategoryID only"
            },
            {
              "key": "B",
              "text": "Separate UNIQUE constraints on both columns plus both foreign keys"
            },
            {
              "key": "C",
              "text": "A composite primary key on both columns but no foreign keys"
            },
            {
              "key": "D",
              "text": "A composite primary key on both columns plus a foreign key from each column to its parent"
            }
          ],
          "answer": "D",
          "explanation": "The composite key prevents repeated pairs without blocking either ID from appearing in other pairs. The two foreign keys ensure both parent rows exist.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W7 SQL_intro Sep 2026, p. 9",
              "file": "reference/Oracle APEX/W7 SQL_intro Sep 2026.pdf",
              "page": 9
            }
          ]
        },
        {
          "id": "mix03-q09",
          "question": "A FreshMart receipt has one cashier. Assume CashierID determines CashierName, and the same cashier can issue many receipts. Which design preserves the cashier link without repeating the cashier name on every receipt?",
          "options": [
            {
              "key": "A",
              "text": "RECEIPT(ReceiptNo, CashierName) only"
            },
            {
              "key": "B",
              "text": "RECEIPT(ReceiptNo, CashierID) and CASHIER(CashierID, CashierName)"
            },
            {
              "key": "C",
              "text": "RECEIPT(ReceiptNo, CashierID, CashierName) only"
            },
            {
              "key": "D",
              "text": "RECEIPT(ReceiptNo) and CASHIER(CashierID, CashierName) with no link"
            }
          ],
          "answer": "B",
          "explanation": "Store the name once with its determinant, CashierID. Keeping CashierID in RECEIPT identifies who issued each receipt.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W5&6_Normalization_Oct26, p. 5",
              "file": "reference/Oracle APEX/W5&6_Normalization_Oct26.pdf",
              "page": 5
            }
          ]
        },
        {
          "id": "mix03-q10",
          "question": "The STUDENT practical requires DOB to store an actual date and CGPA to store a numeric value with one decimal place. Which Oracle column definitions meet those requirements and can store a CGPA of 3.2?",
          "options": [
            {
              "key": "A",
              "text": "DOB VARCHAR2(20), CGPA NUMBER(2,1)"
            },
            {
              "key": "B",
              "text": "DOB DATE, CGPA NUMBER(2,0)"
            },
            {
              "key": "C",
              "text": "DOB DATE, CGPA NUMBER(2,1)"
            },
            {
              "key": "D",
              "text": "DOB NUMBER(8), CGPA VARCHAR2(3)"
            }
          ],
          "answer": "C",
          "explanation": "DATE represents a date, and NUMBER(2,1) has two total digits with one after the decimal point, so it can store 3.2.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "W7 SQL_intro Sep 2026, p. 5",
              "file": "reference/Oracle APEX/W7 SQL_intro Sep 2026.pdf",
              "page": 5
            }
          ]
        }
      ],
      "references": [],
      "subject": "SQL"
    },
    {
      "id": "os-sec-1",
      "code": "1",
      "title": "1. Virtualization",
      "description": "Virtual machines, hypervisors, Type 1 vs Type 2, hardware vs software virtualization, and the JVM.",
      "references": [
        {
          "label": "Installing of OS and Virtualization",
          "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf"
        }
      ],
      "items": [
        {
          "id": "os-virt-q1",
          "question": "What is the main idea of hardware virtualization?",
          "options": [
            {
              "key": "A",
              "text": "Abstract one physical computer into multiple execution environments"
            },
            {
              "key": "B",
              "text": "Install several applications in one operating system"
            },
            {
              "key": "C",
              "text": "Divide a program into multiple threads"
            },
            {
              "key": "D",
              "text": "Store several OS installers without running them"
            }
          ],
          "answer": "A",
          "explanation": "Each virtual environment appears to have its own hardware and can run a guest OS.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q2",
          "question": "Which component abstracts physical hardware to create virtual machines?",
          "options": [
            {
              "key": "A",
              "text": "Class loader"
            },
            {
              "key": "B",
              "text": "Guest operating system"
            },
            {
              "key": "C",
              "text": "Java compiler"
            },
            {
              "key": "D",
              "text": "Hypervisor"
            }
          ],
          "answer": "D",
          "explanation": "The hypervisor provides virtual hardware and manages virtual machines.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 8",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 8
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q3",
          "question": "Which description identifies a virtual machine rather than a guest OS?",
          "options": [
            {
              "key": "A",
              "text": "The operating system installed inside that environment"
            },
            {
              "key": "B",
              "text": "The application used to manage the server"
            },
            {
              "key": "C",
              "text": "A virtual computing environment in which an OS can run"
            },
            {
              "key": "D",
              "text": "The physical server hosting the environment"
            }
          ],
          "answer": "C",
          "explanation": "A VM is the environment; a guest OS is the operating system running inside it.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            },
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 8",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 8
            },
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 14",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 14
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q4",
          "question": "A company moves its separate web and database servers into VMs on one physical server. Which benefit is illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Application portability"
            },
            {
              "key": "B",
              "text": "Server consolidation"
            },
            {
              "key": "C",
              "text": "Rapid porting only"
            },
            {
              "key": "D",
              "text": "Operating system research"
            }
          ],
          "answer": "B",
          "explanation": "Server consolidation combines services previously hosted on separate physical computers.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            },
            {
              "label": "[2] Infx, “Virtulisation”, 2013. (http://www.infx.co.nz/services/virtualisation/) — PDF p. 6",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 6
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q5",
          "question": "A developer tests the same application on Ubuntu and Windows VMs. Which benefit is most directly illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Hardware driver development"
            },
            {
              "key": "B",
              "text": "Server consolidation"
            },
            {
              "key": "C",
              "text": "Rapid porting and testing"
            },
            {
              "key": "D",
              "text": "Bytecode interpretation"
            }
          ],
          "answer": "C",
          "explanation": "Virtual machines provide different environments for testing software.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q6",
          "question": "An experimental guest OS crashes while another VM is running. Assuming the hypervisor and hardware remain healthy, what should normally happen?",
          "options": [
            {
              "key": "A",
              "text": "The other VM continues running"
            },
            {
              "key": "B",
              "text": "All guest OSs must restart"
            },
            {
              "key": "C",
              "text": "The other VM becomes the host OS"
            },
            {
              "key": "D",
              "text": "The hypervisor must reinstall the other VM"
            }
          ],
          "answer": "A",
          "explanation": "Isolation normally confines a guest failure to that guest.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            },
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q7",
          "question": "Why is virtualization useful for operating system research?",
          "options": [
            {
              "key": "A",
              "text": "Research applications cannot modify their guest OS"
            },
            {
              "key": "B",
              "text": "All experiments must use the same guest OS"
            },
            {
              "key": "C",
              "text": "Researchers can test experimental operating systems in separate environments"
            },
            {
              "key": "D",
              "text": "Researchers no longer need an operating system"
            }
          ],
          "answer": "C",
          "explanation": "Virtual machines provide an isolated platform for OS experiments.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q8",
          "question": "Which bottom-to-top architecture describes a Type 1 hypervisor?",
          "options": [
            {
              "key": "A",
              "text": "Hardware → hypervisor → guest OS"
            },
            {
              "key": "B",
              "text": "Hardware → host OS → hypervisor → guest OS"
            },
            {
              "key": "C",
              "text": "Hardware → guest OS → hypervisor"
            },
            {
              "key": "D",
              "text": "Hardware → JVM → guest OS"
            }
          ],
          "answer": "A",
          "explanation": "A bare-metal or native hypervisor runs directly on hardware.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 7",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 7
            },
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 10",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 10
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q9",
          "question": "A Windows laptop runs VirtualBox with Ubuntu installed inside a VM. Which layer order is correct from bottom to top?",
          "options": [
            {
              "key": "A",
              "text": "Hardware → Windows → Ubuntu → VirtualBox"
            },
            {
              "key": "B",
              "text": "Hardware → Windows → VirtualBox → Ubuntu"
            },
            {
              "key": "C",
              "text": "Hardware → Ubuntu → VirtualBox → Windows"
            },
            {
              "key": "D",
              "text": "Hardware → VirtualBox → Windows → Ubuntu"
            }
          ],
          "answer": "B",
          "explanation": "Windows is the host OS, VirtualBox is the Type 2 hypervisor, and Ubuntu is the guest OS.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 18",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 18
            },
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 19",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 19
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q10",
          "question": "Which pair consists entirely of Type 1 hypervisors according to the lecture?",
          "options": [
            {
              "key": "A",
              "text": "VMware ESXi and Microsoft Hyper-V"
            },
            {
              "key": "B",
              "text": "VMware Fusion and Windows Virtual PC"
            },
            {
              "key": "C",
              "text": "VirtualBox and Microsoft Hyper-V"
            },
            {
              "key": "D",
              "text": "VMware Workstation and VMware ESXi"
            }
          ],
          "answer": "A",
          "explanation": "The lecture lists ESXi, KVM and Hyper-V as Type 1 products.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Types of Hypervisors — PDF p. 9",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 9
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q11",
          "question": "Which pair consists entirely of Type 2 hypervisors according to the lecture?",
          "options": [
            {
              "key": "A",
              "text": "KVM and VMware Fusion"
            },
            {
              "key": "B",
              "text": "Microsoft Hyper-V and Windows Virtual PC"
            },
            {
              "key": "C",
              "text": "VMware ESXi and VirtualBox"
            },
            {
              "key": "D",
              "text": "Oracle VM VirtualBox and VMware Workstation Pro"
            }
          ],
          "answer": "D",
          "explanation": "VirtualBox, Workstation Pro/Fusion and Windows Virtual PC are listed as Type 2.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Types of Hypervisors — PDF p. 9",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 9
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q12",
          "question": "An administrator uses a separate Windows PC to manage a server running ESXi directly on hardware. How is the server classified?",
          "options": [
            {
              "key": "A",
              "text": "Software virtualization; ESXi is a software product"
            },
            {
              "key": "B",
              "text": "Type 2; Windows is used for management"
            },
            {
              "key": "C",
              "text": "Type 1; the separate management PC is not its host OS"
            },
            {
              "key": "D",
              "text": "Type 2; all remotely managed VMs are hosted"
            }
          ],
          "answer": "C",
          "explanation": "The management client does not change the server architecture.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 10",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 10
            },
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 13",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 13
            },
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 14",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 14
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-virt-q13",
          "question": "Why is Type 1 generally more efficient than Type 2 in the lecture comparison?",
          "options": [
            {
              "key": "A",
              "text": "It never shares CPU resources between guests"
            },
            {
              "key": "B",
              "text": "It does not depend on an additional conventional host OS layer"
            },
            {
              "key": "C",
              "text": "It runs applications without any guest OS"
            },
            {
              "key": "D",
              "text": "It does not require hardware support"
            }
          ],
          "answer": "B",
          "explanation": "Type 1 runs directly on physical hardware, whereas Type 2 depends on the host OS. Actual performance can vary.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 7",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 7
            },
            {
              "label": "Hardware Virtualization: Type 1 — PDF p. 10",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 10
            },
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q14",
          "question": "Which trade-off correctly compares the two hypervisor types?",
          "options": [
            {
              "key": "A",
              "text": "Type 2 always has higher efficiency and harder installation"
            },
            {
              "key": "B",
              "text": "Both require a separate conventional host OS"
            },
            {
              "key": "C",
              "text": "Type 1 handles hardware support; Type 2 relies on the host OS and is easier to install"
            },
            {
              "key": "D",
              "text": "Type 1 requires a host OS; Type 2 handles hardware directly"
            }
          ],
          "answer": "C",
          "explanation": "The lecture contrasts hardware support, host dependency and ease of installation.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q15",
          "question": "Windows is the host OS for VirtualBox. If Windows crashes, what is the most reasonable consequence?",
          "options": [
            {
              "key": "A",
              "text": "The running VMs are interrupted because the hypervisor depends on Windows"
            },
            {
              "key": "B",
              "text": "Only one guest is interrupted because every guest is isolated"
            },
            {
              "key": "C",
              "text": "The guests automatically become Type 1 VMs"
            },
            {
              "key": "D",
              "text": "The guests keep running independently of the host OS"
            }
          ],
          "answer": "A",
          "explanation": "Type 2 relies on the host OS; guest isolation does not remove that dependency.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 21",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 21
            },
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-virt-q16",
          "question": "In the lecture example, a Linux guest uses write() and the Windows host provides WriteConsole(). What does this illustrate?",
          "options": [
            {
              "key": "A",
              "text": "Compiling Java source into bytecode"
            },
            {
              "key": "B",
              "text": "Direct communication between two guest OSs"
            },
            {
              "key": "C",
              "text": "A Type 1 hypervisor removing the host OS"
            },
            {
              "key": "D",
              "text": "Mapping guest services to host OS functionality"
            }
          ],
          "answer": "D",
          "explanation": "The slide illustrates how a hosted environment maps guest services to host functionality; it is a conceptual example.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 21",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 21
            },
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 22",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 22
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-virt-q17",
          "question": "Which statement best compares hardware and software virtualization as taught in this lecture?",
          "options": [
            {
              "key": "A",
              "text": "Hardware virtualization means Type 1 only; software virtualization means Type 2 only"
            },
            {
              "key": "B",
              "text": "Hardware virtualization provides virtual hardware for guest OSs; software virtualization such as JVM provides an application execution environment"
            },
            {
              "key": "C",
              "text": "The difference is whether a physical CPU is present"
            },
            {
              "key": "D",
              "text": "Hardware virtualization executes Java bytecode; software virtualization runs complete guest OSs"
            }
          ],
          "answer": "B",
          "explanation": "Both hypervisor types are hardware virtualization; JVM is the lecture example of application virtualization.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            },
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 7",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 7
            },
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q18",
          "question": "Which output does a Java compiler produce in the lecture model?",
          "options": [
            {
              "key": "A",
              "text": "A guest OS disk image"
            },
            {
              "key": "B",
              "text": "Architecture-neutral bytecode in a .class file"
            },
            {
              "key": "C",
              "text": "A separate native executable for every operating system"
            },
            {
              "key": "D",
              "text": "A hypervisor configuration file"
            }
          ],
          "answer": "B",
          "explanation": "The compiler produces bytecode that a compatible JVM can execute.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q19",
          "question": "A Java class file compiled on Windows is copied to Linux. Why can it run there with a compatible JVM?",
          "options": [
            {
              "key": "A",
              "text": "The class file contains a complete Linux operating system"
            },
            {
              "key": "B",
              "text": "The Linux machine must first run Windows in a VM"
            },
            {
              "key": "C",
              "text": "The Java compiler must always recompile the original source on Linux"
            },
            {
              "key": "D",
              "text": "The bytecode is architecture-neutral and the JVM supplies its execution environment"
            }
          ],
          "answer": "D",
          "explanation": "Compatible JVMs execute the same architecture-neutral bytecode, supporting portability.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            },
            {
              "label": "Benefits of Software Virtualization — PDF p. 27",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 27
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q20",
          "question": "What is the role of the class loader in the lecture JVM diagram?",
          "options": [
            {
              "key": "A",
              "text": "Allocate virtual hardware to a guest OS"
            },
            {
              "key": "B",
              "text": "Execute the bytecode instructions"
            },
            {
              "key": "C",
              "text": "Translate source code into bytecode"
            },
            {
              "key": "D",
              "text": "Load compiled class files"
            }
          ],
          "answer": "D",
          "explanation": "The class loader loads compiled program and Java API classes.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: Java Virtual Machine — PDF p. 26",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 26
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q21",
          "question": "What is the role of the Java interpreter in the lecture JVM model?",
          "options": [
            {
              "key": "A",
              "text": "Load class files as its primary role"
            },
            {
              "key": "B",
              "text": "Execute Java bytecode"
            },
            {
              "key": "C",
              "text": "Compile .java source into .class files"
            },
            {
              "key": "D",
              "text": "Manage multiple guest operating systems"
            }
          ],
          "answer": "B",
          "explanation": "The interpreter executes the bytecode in the simplified lecture model.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: Java Virtual Machine — PDF p. 26",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 26
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-virt-q22",
          "question": "Which sequence correctly describes the Java execution model in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Source code → compiler → bytecode → class loader → interpreter"
            },
            {
              "key": "B",
              "text": "Source code → interpreter → compiler → bytecode → class loader"
            },
            {
              "key": "C",
              "text": "Bytecode → compiler → source code → interpreter"
            },
            {
              "key": "D",
              "text": "Source code → hypervisor → guest OS → class loader"
            }
          ],
          "answer": "A",
          "explanation": "The compiler produces bytecode, the class loader loads compiled classes and the interpreter executes bytecode.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            },
            {
              "label": "Software Virtualization: Java Virtual Machine — PDF p. 26",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 26
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-virt-q23",
          "question": "Which pair identifies the two benefits of software virtualization listed in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "CPU scheduling and memory paging"
            },
            {
              "key": "B",
              "text": "Server consolidation and physical hardware replacement"
            },
            {
              "key": "C",
              "text": "Application isolation from underlying architecture and portability"
            },
            {
              "key": "D",
              "text": "Guest OS installation and hardware driver updates"
            }
          ],
          "answer": "C",
          "explanation": "Software virtualization abstracts the underlying architecture to support portable applications.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Software Virtualization — PDF p. 27",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 27
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-virt-q24",
          "question": "A student wants to run Kali Linux and also execute a Java .class file on Windows. Which solution matches each task?",
          "options": [
            {
              "key": "A",
              "text": "A Java compiler alone for both tasks"
            },
            {
              "key": "B",
              "text": "A JVM for Kali; a hypervisor for the Java file"
            },
            {
              "key": "C",
              "text": "A JVM for both tasks"
            },
            {
              "key": "D",
              "text": "A hypervisor for Kali; a compatible JVM for the Java file"
            }
          ],
          "answer": "D",
          "explanation": "A full guest OS needs a system VM; the Java file needs a compatible application runtime.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            },
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 19",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 19
            },
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            }
          ],
          "difficulty": "challenging"
        }
      ],
      "subject": "Operating System"
    },
    {
      "id": "os-sec-2",
      "code": "2",
      "title": "2. Process Communication",
      "description": "Inter-process communication, shared memory, message passing, producer-consumer, synchronization, and race conditions.",
      "references": [
        {
          "label": "Process Communication lecture",
          "file": "reference/OS/8- Process Communication sep26.pdf"
        },
        {
          "label": "Tutorial 5: Process Communication",
          "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf"
        }
      ],
      "items": [
        {
          "id": "os-ipc-q1",
          "question": "Which processes need IPC according to the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Cooperating processes that can affect one another"
            },
            {
              "key": "B",
              "text": "Only processes running on different computers"
            },
            {
              "key": "C",
              "text": "Only processes in the terminated state"
            },
            {
              "key": "D",
              "text": "Independent processes that cannot affect one another"
            }
          ],
          "answer": "A",
          "explanation": "IPC lets cooperating processes exchange information and coordinate activity.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Introduction — PDF p. 2",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 2
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q2",
          "question": "Which pair names the two IPC models in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Long-term and short-term scheduling"
            },
            {
              "key": "B",
              "text": "Direct communication and shared memory only"
            },
            {
              "key": "C",
              "text": "Synchronous and asynchronous scheduling"
            },
            {
              "key": "D",
              "text": "Shared memory and message passing"
            }
          ],
          "answer": "D",
          "explanation": "Shared memory and message passing are the two models.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Interprocess Communication (IPC) — PDF p. 7",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 7
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q3",
          "question": "Several users access the same file. Which reason for IPC does this illustrate?",
          "options": [
            {
              "key": "A",
              "text": "Information sharing"
            },
            {
              "key": "B",
              "text": "Computation speedup"
            },
            {
              "key": "C",
              "text": "Convenience"
            },
            {
              "key": "D",
              "text": "Modularity"
            }
          ],
          "answer": "A",
          "explanation": "Multiple users or processes may need the same information.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Reasons for Interprocess Communication (IPC) — PDF p. 4",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 4
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q4",
          "question": "A task is split into subtasks executed concurrently to finish faster. Which reason for IPC is illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Convenience"
            },
            {
              "key": "B",
              "text": "Information sharing only"
            },
            {
              "key": "C",
              "text": "Modularity only"
            },
            {
              "key": "D",
              "text": "Computation speedup"
            }
          ],
          "answer": "D",
          "explanation": "Dividing computation into concurrent subtasks can improve speed.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Reasons for Interprocess Communication (IPC) — PDF p. 4",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 4
            },
            {
              "label": "Computation Speedup — PDF p. 5",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 5
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q5",
          "question": "A system divides its functions into separate cooperating processes. Which IPC motivation is most directly illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Computation speedup"
            },
            {
              "key": "B",
              "text": "Buffering"
            },
            {
              "key": "C",
              "text": "Modularity"
            },
            {
              "key": "D",
              "text": "Information sharing"
            }
          ],
          "answer": "C",
          "explanation": "Modularity divides system functions into separate processes.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Reasons for Interprocess Communication (IPC) — PDF p. 4",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 4
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q6",
          "question": "A user edits a document while another process prints it. Which IPC motivation is illustrated in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Modularity only"
            },
            {
              "key": "B",
              "text": "Convenience"
            },
            {
              "key": "C",
              "text": "Computation speedup only"
            },
            {
              "key": "D",
              "text": "Direct addressing"
            }
          ],
          "answer": "B",
          "explanation": "Convenience allows a user to work on multiple tasks at the same time.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Reasons for Interprocess Communication (IPC) — PDF p. 4",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 4
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q7",
          "question": "How do processes exchange data using shared memory after the region is established?",
          "options": [
            {
              "key": "A",
              "text": "Read and write the shared memory region"
            },
            {
              "key": "B",
              "text": "Create a new process for each item"
            },
            {
              "key": "C",
              "text": "Send every item through a kernel mailbox"
            },
            {
              "key": "D",
              "text": "Copy each item into the ready queue"
            }
          ],
          "answer": "A",
          "explanation": "The kernel helps establish the region; processes then exchange data by reading and writing it.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory — PDF p. 9",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 9
            },
            {
              "label": "Shared-Memory vs. Message Passing — PDF p. 59",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 59
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q8",
          "question": "What is the main concern when cooperating processes use shared memory?",
          "options": [
            {
              "key": "A",
              "text": "Using fixed-size messages"
            },
            {
              "key": "B",
              "text": "Creating a mailbox for every read"
            },
            {
              "key": "C",
              "text": "Ensuring all processes have the same PID"
            },
            {
              "key": "D",
              "text": "Synchronizing access to shared data"
            }
          ],
          "answer": "D",
          "explanation": "Synchronization ensures correct ordering and avoids conflicting updates.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory — PDF p. 18",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 18
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q9",
          "question": "A consumer reads a shared buffer before the producer writes new data. What is the problem?",
          "options": [
            {
              "key": "A",
              "text": "The producer must be a different operating system"
            },
            {
              "key": "B",
              "text": "The consumer may read missing or outdated data because operations are not synchronized"
            },
            {
              "key": "C",
              "text": "The consumer must always have higher CPU priority"
            },
            {
              "key": "D",
              "text": "The shared memory automatically becomes a mailbox"
            }
          ],
          "answer": "B",
          "explanation": "The producer must make the data available before it is consumed.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory — PDF p. 14",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 14
            },
            {
              "label": "Shared-Memory — PDF p. 15",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 15
            },
            {
              "label": "Shared-Memory — PDF p. 16",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 16
            },
            {
              "label": "Shared-Memory — PDF p. 17",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 17
            },
            {
              "label": "Shared-Memory — PDF p. 18",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 18
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q10",
          "question": "Two processes simultaneously select the same free printer spooler slot. What can happen?",
          "options": [
            {
              "key": "A",
              "text": "The processes automatically switch to message passing"
            },
            {
              "key": "B",
              "text": "A race condition may cause one print request to overwrite the other"
            },
            {
              "key": "C",
              "text": "Both requests necessarily get unique slots"
            },
            {
              "key": "D",
              "text": "The printer always processes both requests atomically"
            }
          ],
          "answer": "B",
          "explanation": "Without coordination, both can select the same slot and interfere with each other.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Race Condition in Shared-Memory — PDF p. 20",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 20
            },
            {
              "label": "Race Condition in Shared-Memory — PDF p. 23",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 23
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-ipc-q11",
          "question": "What best defines a race condition in the shared-memory examples?",
          "options": [
            {
              "key": "A",
              "text": "Every process waits for its own private resource"
            },
            {
              "key": "B",
              "text": "A process sends a message to a mailbox"
            },
            {
              "key": "C",
              "text": "Two processes run concurrently without sharing resources"
            },
            {
              "key": "D",
              "text": "The outcome depends on the timing or order of concurrent access to a shared resource"
            }
          ],
          "answer": "D",
          "explanation": "Conflicting concurrent accesses can cause data integrity problems.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory — PDF p. 18",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 18
            },
            {
              "label": "Race Condition — PDF p. 19",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 19
            },
            {
              "label": "Race Condition in Shared-Memory — PDF p. 23",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 23
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q12",
          "question": "Which operations are provided by the message-passing facility?",
          "options": [
            {
              "key": "A",
              "text": "send and receive"
            },
            {
              "key": "B",
              "text": "compile and load"
            },
            {
              "key": "C",
              "text": "read and write to a common memory region only"
            },
            {
              "key": "D",
              "text": "fork and terminate"
            }
          ],
          "answer": "A",
          "explanation": "The lecture identifies send and receive as the two basic operations.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Message Passing — PDF p. 27",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 27
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q13",
          "question": "What is the trade-off of fixed-size messages in the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Fixed-size messages can only carry numbers"
            },
            {
              "key": "B",
              "text": "The programmer never needs to consider message size"
            },
            {
              "key": "C",
              "text": "Simpler system implementation, but programmers may need to split data"
            },
            {
              "key": "D",
              "text": "Harder system implementation, but no programmer work is required"
            }
          ],
          "answer": "C",
          "explanation": "Fixed lengths simplify the system but may require programmer-side splitting.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Message Passing — PDF p. 28",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 28
            },
            {
              "label": "Example — PDF p. 30",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 30
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q14",
          "question": "A facility accepts exactly five characters per fixed-size message. How many messages are needed to send the 12-character text Good Morning, including its space?",
          "options": [
            {
              "key": "A",
              "text": "Four"
            },
            {
              "key": "B",
              "text": "Three"
            },
            {
              "key": "C",
              "text": "Two"
            },
            {
              "key": "D",
              "text": "One"
            }
          ],
          "answer": "B",
          "explanation": "Split into Good , Morni, and ng (padding the final chunk if required).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Message Passing — PDF p. 28",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 28
            },
            {
              "label": "Example — PDF p. 30",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 30
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-ipc-q15",
          "question": "What information normally belongs in a message header rather than its body?",
          "options": [
            {
              "key": "A",
              "text": "The receiving program source code"
            },
            {
              "key": "B",
              "text": "The shared memory contents only"
            },
            {
              "key": "C",
              "text": "The complete user message only"
            },
            {
              "key": "D",
              "text": "Destination, source and message length"
            }
          ],
          "answer": "D",
          "explanation": "The header stores metadata; the body stores the information to transfer.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Example — PDF p. 29",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 29
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q16",
          "question": "Which issues must be considered when implementing a message-passing link?",
          "options": [
            {
              "key": "A",
              "text": "Guest OS installation, hardware support and hypervisor type"
            },
            {
              "key": "B",
              "text": "Direct/indirect communication, synchronous/asynchronous communication, and buffering"
            },
            {
              "key": "C",
              "text": "Class loading, compilation and interpretation"
            },
            {
              "key": "D",
              "text": "CPU scheduling, paging and segmentation"
            }
          ],
          "answer": "B",
          "explanation": "The lecture lists these three message-passing implementation issues.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Message Passing Model — PDF p. 33",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 33
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q17",
          "question": "In direct communication, how does a sender identify the receiver?",
          "options": [
            {
              "key": "A",
              "text": "By writing to an arbitrary shared address"
            },
            {
              "key": "B",
              "text": "By naming a CPU core"
            },
            {
              "key": "C",
              "text": "By explicitly naming the receiving process"
            },
            {
              "key": "D",
              "text": "By naming a shared mailbox only"
            }
          ],
          "answer": "C",
          "explanation": "Direct communication explicitly names the partner process.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Direct and Indirect Communication — PDF p. 34",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 34
            },
            {
              "label": "Direct Communication — PDF p. 35",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 35
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q18",
          "question": "Which property belongs to indirect communication?",
          "options": [
            {
              "key": "A",
              "text": "The sender must explicitly name every receiving process"
            },
            {
              "key": "B",
              "text": "Processes communicate through a shared mailbox with a unique ID"
            },
            {
              "key": "C",
              "text": "The link can never be associated with more than two processes"
            },
            {
              "key": "D",
              "text": "Each pair must have exactly one link and no mailbox"
            }
          ],
          "answer": "B",
          "explanation": "A common mailbox establishes the link and can be associated with multiple processes.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Indirect Communication — PDF p. 36",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 36
            },
            {
              "label": "Indirect Communication — PDF p. 37",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 37
            },
            {
              "label": "Indirect Communication — PDF p. 44",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 44
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q19",
          "question": "What is the correct sequence for using an indirect communication mailbox?",
          "options": [
            {
              "key": "A",
              "text": "Create mailbox → send/receive messages → destroy mailbox"
            },
            {
              "key": "B",
              "text": "Create mailbox → destroy mailbox → send message"
            },
            {
              "key": "C",
              "text": "Send message → destroy mailbox → create mailbox"
            },
            {
              "key": "D",
              "text": "Destroy mailbox → receive → create mailbox"
            }
          ],
          "answer": "A",
          "explanation": "The lecture specifies creation, communication and destruction.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Indirect Communication — PDF p. 37",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 37
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q20",
          "question": "P and Q both use mailbox A, and Q also uses mailbox B with R. Which claim is consistent with the lecture?",
          "options": [
            {
              "key": "A",
              "text": "All communication must be direct because there are three processes"
            },
            {
              "key": "B",
              "text": "Every process is restricted to one mailbox"
            },
            {
              "key": "C",
              "text": "Indirect links may involve multiple processes and a pair may share several links"
            },
            {
              "key": "D",
              "text": "Each mailbox can contain messages from only one fixed sender"
            }
          ],
          "answer": "C",
          "explanation": "Indirect communication supports flexible links through common mailboxes.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Indirect Communication — PDF p. 36",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 36
            },
            {
              "label": "Indirect Communication — PDF p. 41",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 41
            },
            {
              "label": "Indirect Communication — PDF p. 44",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 44
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-ipc-q21",
          "question": "A sender must wait until its message is received before continuing. Which communication mode is illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Synchronous"
            },
            {
              "key": "B",
              "text": "Shared-memory polling only"
            },
            {
              "key": "C",
              "text": "Asynchronous"
            },
            {
              "key": "D",
              "text": "Indirect communication necessarily"
            }
          ],
          "answer": "A",
          "explanation": "Synchronous communication requires the sender to wait for receipt as described in the lecture.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Synchronous vs. Asynchronous — PDF p. 46",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 46
            },
            {
              "label": "Synchronous — PDF p. 49",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 49
            },
            {
              "label": "Synchronous — PDF p. 53",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 53
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q22",
          "question": "A sender places messages in a temporary queue and continues working without waiting for the receiver. Which mode is illustrated?",
          "options": [
            {
              "key": "A",
              "text": "Asynchronous message passing"
            },
            {
              "key": "B",
              "text": "Direct shared-memory access"
            },
            {
              "key": "C",
              "text": "Synchronous message passing"
            },
            {
              "key": "D",
              "text": "Type 1 virtualization"
            }
          ],
          "answer": "A",
          "explanation": "Asynchronous sending can continue without waiting, using a buffer in the lecture example.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Synchronous vs. Asynchronous — PDF p. 46",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 46
            },
            {
              "label": "Asynchronous — PDF p. 54",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 54
            },
            {
              "label": "Asynchronous — PDF p. 58",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 58
            }
          ],
          "difficulty": "medium"
        },
        {
          "id": "os-ipc-q23",
          "question": "What is the purpose of a buffer in the asynchronous message-passing example?",
          "options": [
            {
              "key": "A",
              "text": "Execute the receiving process instructions"
            },
            {
              "key": "B",
              "text": "Guarantee that the receiver has already read each message"
            },
            {
              "key": "C",
              "text": "Temporarily hold messages until they can be received"
            },
            {
              "key": "D",
              "text": "Replace the sender process"
            }
          ],
          "answer": "C",
          "explanation": "Messages reside in a temporary queue before delivery or consumption.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Asynchronous — PDF p. 54",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 54
            },
            {
              "label": "Asynchronous — PDF p. 58",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 58
            }
          ],
          "difficulty": "easy"
        },
        {
          "id": "os-ipc-q24",
          "question": "Why is shared memory generally faster for exchanging data within the same system, according to the lecture?",
          "options": [
            {
              "key": "A",
              "text": "Message passing cannot operate within one computer"
            },
            {
              "key": "B",
              "text": "Shared memory never requires synchronization"
            },
            {
              "key": "C",
              "text": "After setup, data exchange does not require kernel assistance each time"
            },
            {
              "key": "D",
              "text": "Shared memory never requires a system call at any stage"
            }
          ],
          "answer": "C",
          "explanation": "System calls establish shared memory, then processes access the shared region directly.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory vs. Message Passing — PDF p. 59",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 59
            }
          ],
          "difficulty": "challenging"
        },
        {
          "id": "os-ipc-q25",
          "question": "Two processes on different computers need to exchange small amounts of data. Which model does the lecture identify as easier to implement for this case?",
          "options": [
            {
              "key": "A",
              "text": "Direct access to the other computer’s private memory"
            },
            {
              "key": "B",
              "text": "Producer-consumer shared buffer only"
            },
            {
              "key": "C",
              "text": "Shared memory"
            },
            {
              "key": "D",
              "text": "Message passing"
            }
          ],
          "answer": "D",
          "explanation": "The comparison slide identifies message passing as easier for inter-computer communication and useful for smaller data exchanges.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory vs. Message Passing — PDF p. 59",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 59
            }
          ],
          "difficulty": "medium"
        }
      ],
      "subject": "Operating System"
    },
    {
      "id": "os-sec-1-subjective",
      "code": "1",
      "title": "1. Virtualization — Subjective practice",
      "description": "Written questions with indicative marking guidance.",
      "references": [
        {
          "label": "Installing of OS and Virtualization",
          "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf"
        }
      ],
      "items": [
        {
          "id": "os-virt-s1",
          "question": "Define hardware virtualization and state one benefit.",
          "marks": 3,
          "answer": "Hardware virtualization abstracts one physical computer into multiple execution environments so different operating systems can run concurrently (2). Any one benefit: isolation, testing, consolidation or OS research (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            },
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            }
          ]
        },
        {
          "id": "os-virt-s2",
          "question": "Explain any four benefits of hardware virtualization.",
          "marks": 4,
          "answer": "Isolation/protection; rapid porting and testing; server consolidation; platform for OS research. Award one mark per correctly explained benefit.",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Benefits of Hardware Virtualization — PDF p. 5",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 5
            },
            {
              "label": "[2] Infx, “Virtulisation”, 2013. (http://www.infx.co.nz/services/virtualisation/) — PDF p. 6",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 6
            }
          ]
        },
        {
          "id": "os-virt-s3",
          "question": "Compare Type 1 and Type 2 hypervisors in terms of architecture, efficiency and hardware support. Give one example of each.",
          "marks": 6,
          "answer": "Direct hardware vs host OS layer (2); Type 1 generally more efficient (1); Type 1 handles hardware support whereas Type 2 relies on host OS (1); one valid example each (2).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 7",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 7
            },
            {
              "label": "Types of Hypervisors — PDF p. 9",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 9
            },
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ]
        },
        {
          "id": "os-virt-s4",
          "question": "A Windows laptop uses VirtualBox to run Ubuntu. Identify the host OS, hypervisor and guest OS, and explain what happens if the host OS crashes.",
          "marks": 5,
          "answer": "Windows (1), VirtualBox (1), Ubuntu (1). Running VM is interrupted (1) because the hypervisor depends on host OS (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 19",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 19
            },
            {
              "label": "Hardware Virtualization: Type 2 — PDF p. 21",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 21
            },
            {
              "label": "Type 1 vs. Type 2 — PDF p. 23",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 23
            }
          ]
        },
        {
          "id": "os-virt-s5",
          "question": "Compare hardware virtualization with software virtualization, giving one example of each.",
          "marks": 4,
          "answer": "Hardware virtualization presents virtual hardware for guest OSs (1), e.g. VirtualBox (1). Software virtualization supplies an application execution environment (1), e.g. JVM (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Hardware Virtualization — PDF p. 4",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 4
            },
            {
              "label": "Hardware Virtualization: Type 1 and Type 2 — PDF p. 7",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 7
            },
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            }
          ]
        },
        {
          "id": "os-virt-s6",
          "question": "Explain how a Java program can run on different operating systems. Include compiler, bytecode, class loader and interpreter.",
          "marks": 6,
          "answer": "Compiler converts source to architecture-neutral bytecode (2); class loader loads compiled classes (1); interpreter executes bytecode (1); compatible JVM on each platform (1); portability across architectures (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Software Virtualization: — PDF p. 25",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 25
            },
            {
              "label": "Software Virtualization: Java Virtual Machine — PDF p. 26",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 26
            },
            {
              "label": "Benefits of Software Virtualization — PDF p. 27",
              "file": "reference/OS/2- Installing of OS and Virtualization apr25.pdf",
              "page": 27
            }
          ]
        }
      ],
      "subject": "Operating System"
    },
    {
      "id": "os-sec-2-subjective",
      "code": "2",
      "title": "2. Process Communication — Subjective practice",
      "description": "Written questions with indicative marking guidance.",
      "references": [
        {
          "label": "Process Communication lecture",
          "file": "reference/OS/8- Process Communication sep26.pdf"
        },
        {
          "label": "Tutorial 5: Process Communication",
          "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf"
        }
      ],
      "items": [
        {
          "id": "os-ipc-s1",
          "question": "Compare shared memory and message passing in terms of mechanism, speed and synchronization.",
          "marks": 6,
          "answer": "Shared memory uses a common region (1); message passing uses send/receive (1); shared memory generally faster after setup (1); message passing typically involves kernel intervention (1); shared memory requires coordinated access (1); message passing avoids direct shared-memory coordination, although blocking and application ordering still matter (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Interprocess Communication (IPC) — PDF p. 7",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 7
            },
            {
              "label": "Shared-Memory — PDF p. 9",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 9
            },
            {
              "label": "Message Passing — PDF p. 27",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 27
            },
            {
              "label": "Shared-Memory vs. Message Passing — PDF p. 59",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 59
            },
            {
              "label": "Tutorial 5, question 1 — PDF p. 1",
              "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf",
              "page": 1
            }
          ]
        },
        {
          "id": "os-ipc-s2",
          "question": "Explain the main factor to consider when processes communicate using shared memory. Use a producer-consumer example.",
          "marks": 4,
          "answer": "Synchronization (1); producer writes before consumer reads (1); consumer avoids missing/stale data (1); concurrent producers must avoid conflicting updates (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Shared-Memory — PDF p. 10",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 10
            },
            {
              "label": "Shared-Memory — PDF p. 18",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 18
            },
            {
              "label": "Tutorial 5, question 2 — PDF p. 1",
              "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf",
              "page": 1
            }
          ]
        },
        {
          "id": "os-ipc-s3",
          "question": "Explain the requirement for synchronous message passing from the sender and receiver perspectives.",
          "marks": 4,
          "answer": "Sender sends and waits (1); cannot continue sending until receipt (1); receiver must receive/accept the message (1); sender can continue after receipt/confirmation in lecture example (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Synchronous vs. Asynchronous — PDF p. 46",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 46
            },
            {
              "label": "Synchronous — PDF p. 49",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 49
            },
            {
              "label": "Synchronous — PDF p. 52",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 52
            },
            {
              "label": "Synchronous — PDF p. 53",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 53
            },
            {
              "label": "Tutorial 5, question 3 — PDF p. 1",
              "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf",
              "page": 1
            }
          ]
        },
        {
          "id": "os-ipc-s4",
          "question": "Explain race condition using the printer spooler example.",
          "marks": 4,
          "answer": "Concurrent access to shared resource (1); outcome depends on ordering (1); two processes select same slot (1); one request may overwrite the other (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Race Condition — PDF p. 19",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 19
            },
            {
              "label": "Race Condition in Shared-Memory — PDF p. 23",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 23
            },
            {
              "label": "Tutorial 5, question 4 — PDF p. 1",
              "file": "reference/OS/OSS1014 Tutorial5- process communication apr26.pdf",
              "page": 1
            }
          ]
        },
        {
          "id": "os-ipc-s5",
          "question": "Differentiate direct and indirect message passing. Include addressing and link properties.",
          "marks": 4,
          "answer": "Direct explicitly names partner (1), one link per pair (1); indirect uses common mailbox ID (1), may associate multiple processes or multiple links per pair (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Direct Communication — PDF p. 35",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 35
            },
            {
              "label": "Indirect Communication — PDF p. 36",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 36
            }
          ]
        },
        {
          "id": "os-ipc-s6",
          "question": "Compare fixed-size and variable-size messages from the programmer and system implementation perspectives.",
          "marks": 4,
          "answer": "Fixed: easier system (1), harder programmer due to splitting (1). Variable: harder system (1), easier programmer (1).",
          "referenceLabel": "Review source",
          "references": [
            {
              "label": "Message Passing — PDF p. 28",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 28
            },
            {
              "label": "Example — PDF p. 30",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 30
            },
            {
              "label": "Example — PDF p. 32",
              "file": "reference/OS/8- Process Communication sep26.pdf",
              "page": 32
            }
          ]
        }
      ],
      "subject": "Operating System"
    }
  ]
};

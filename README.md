# Final-Project
STORY
(idea) The priceless magic rubber duck has been stolen from the Royal Museum of Oddities. This is no ordinary rubber duck; it is said to be able to grant one wish to the owner of the duck. 

You play the role of a detective investigating the theft of the duck. 

You need to search for the clues and interrogate the suspects to find out who stole the duck. 

However, during the investigation, something odd occurs – your memories do not seem to correlate with those of the suspects. (this can be changed to something else if we don’t like) 

Good ending- find the thieves  

Bad ending- you let the thief’s escape 

Secret ending- you steal the duck 
<h1>Team Memebers and roles</h1>
Isabella - CSS and flow chart

John - JavaScript and HTML<br>
Joseph - JavaScript and HTML

<h1>Story Flow Chart</h1>
flowchart TB<br>
    A(["start"])-->B[backstory]<br>
    B[backstory] --> C[evidence from crime scene]<br>
    C --> D{Who will you arrest}<br>
    D --> E[arrest the thieves]<br>
    D --> F[let the theives go]<br>
    D --> G[steal the duck for yourself]<br>
    E --> H(Ending 1)<br>
    F --> I(Ending 2)<br>
    G --> J{Do you get Away with it?}<br>
    J --> K(good ending)<br>
    J --> L(bad ending)<br>
    H --> M([END])<br>
    I --> M<br>
    K --> M<br>
    L --> M



## Story Flowchart

```mermaid
flowchart TB
    A(["Start"]) --> B["Backstory"]
    B --> C["Evidence from Crime Scene"]
    C --> D{"What will you do?"}

    D --> E["Arrest the Thieves"]
    D --> F["Let the Thieves Go"]
    D --> G["Steal the Duck for Yourself"]

    E --> H(["Ending 1: Hero Detective"])
    F --> I(["Ending 2: Worst Detective Ever"])

    G --> J{"Do You Get Away With It?"}
    J --> K(["Good Ending: Perfect Crime"])
    J --> L(["Bad Ending: Caught Red-Handed"])

    H --> M(["End"])
    I --> M
    K --> M
    L --> M
```



# What is JSX, and why is it used?
**JSX :** <br>
A syntex extension for JS used in react.<br>
It is used because:<br>
>> We can write HTML like code within JS<br>
>> Can easily create UI components<br>
>> Can easily understand the structure.

# What is the difference between State and Props?
**State :**<br>
>> It's written within a component<br>
>> Data can be changed<br>

**Props :**<br>
>> Passed to a component by its parent<br>
>> Receiver component can't change data

# What is the useState hook, and how does it work?
**useState hook :**<br>
A fundamental hook in react that allows functional components to manage state.<br>
Work Procedure:<br>
>> It has an initial state e.g. useState(0) means that the initial state value is set as 0.<br>
>> It can update it's state over time.

# How can you share state between components in React?
We can move the state to a common *parent* component and pass it to *child* components via props. Then, the *child* component can recieves it and can access or update it via props.

# How is event handling done in React?
A function is created for performing some task or event. Then it is passed to *event handler methods* like *onClick={}*, *onChange={}* etc.<br>
When a user interacts with a component like button, the event gets triggered.
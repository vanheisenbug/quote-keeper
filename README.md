## Looks like I managed to solve the previous issue

# Now, controller who asks for a change is the one that actually finishes the request

# form controller and view just care about rendering and calling submitCallback

# Then passing the form values into the submitCallback

# The form validation is still bad but I'll stick with it for now

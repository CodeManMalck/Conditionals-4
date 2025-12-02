Given two parameters, a `superhero` and a `city`, write a function called `getHeadline` that returns a newspaper headline if (and only if) our city gets saved — which we'll know based on the location and the superhero present.  

In this DC/Marvel comics world, here is who we have:

- Three superheros: Superman, Batman, Spiderman,
- Three aliases: Clark Kent, Bruce Wayne, and Peter Parker,
- And three locations: Metropolis, Gotham City, and New York City.

We also know that each alias corresponds to a particular superhero, so...

- The alias Clark Kent belongs to Superman,
- Bruce Wayne belongs to Batman,
- and Peter Parker belongs to Spiderman.

 

And we know that each superhero is located in a different city...

- Superman oversees Metropolis.
- Batman patrols Gotham City.
- Spiderman keeps New York City safe.

To find out if the city is saved, determine if the superhero provided is in their respective city. And if so, return a headline that look like the following: 

> __________, living under the alias of __\_\_\_\_\_\_\__, saved the city of \_\_\_\_\_\_\_\_\__!

If the right superhero isn't present in the right city, the city isn't saved, and the function should return an empty string (`''`).

So for example:

```
`> getHeadline("Batman", "Gotham City")`
```

```
`'`Batman, living under the alias of Bruce Wayne, saved the city of Gotham City.'
```

```
> `getHeadline("Superman", "Metropolis")`
```

```
`'`Superman, living under the alias of Clark Kent, saved the city of Metropolis!' 
```

```
// This is a wrong combination, the city isn't saved :(
```

```
> getHeadline("Spiderman", "Gotham City")
```

```
''
```


# Database of Selection Techniques in Consumer VR Applications

This [interactive database](https://www.eecs.ucf.edu/isuelab/research/vr_selections/) contains a taxonomy with examples and scenarios where selections occur in 200+ consumer VR applications. The goal of this work is to connect the research and literature on VR selection methodology with implementations in-practice. [The research paper](https://www.eecs.ucf.edu/isuelab/publications/pubs/MaslychISMAR2024.pdf) was presented at IEEE ISMAR 2024.

![Taxonomy](docs/TAXONOMY.svg)

## Contributing to the database

Community contributions are welcome! Please open a pull request with changes to [data_website.csv](src/public/data_website.csv) file. After we review the changes and approve them, they will appear on the website.

## Citing

If you find this work useful, consider citing it:

```bibtex
@inproceedings{maslych2024selectionsdatabase,
      author = {Maslych, Mykola and Yu, Difeng and Ghasemaghaei, Amirpouya and Hmaiti, Yahya and Martinez, Esteban Segarra and Simon, Dominic and Taranta, Eugene Matthew and Bergström, Joanna and LaViola Jr, Joseph J.},
      booktitle = {2024 IEEE International Symposium on Mixed and Augmented Reality (ISMAR)},
      title = {From Research to Practice: Survey and Taxonomy of Object Selection in Consumer VR Applications},
      publisher = {IEEE},
      location = {Seattle, WA, USA},
      pages = {990--999},
      doi = {10.1109/ISMAR62088.2024.00115},
      month = {October},
      year = {2024},
}
```

## Development and deployment

Requires `node`, `yarn`.

### Installing dependencies

```bash
yarn install
```

### Development server

```bash
yarn dev
```

### Generate static pages

```bash
yarn generate
```

### Serve generated static pages to test locally

```bash
yarn preview:static
# npx serve .output/public
```

This serves a local directory that mirrors the production URL path. Open
`http://localhost:3000/isuelab/research/vr_selections/`.

### Deploy

```bash
scp -P PORT -r ./.output/public/* USER@SERVER:/home/www/eecs-web/isuelab/research/vr_selections/
```

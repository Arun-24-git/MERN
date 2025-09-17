import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { yellow } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import axios from 'axios';
import Grid from '@mui/material/Grid';

const Products = () => {
    const [products, setp] = useState([])
    axios.get('https://fakestoreapi.com/products')
        .then(
            (res) => {
                setp(res.data)
            }
        )

    return (
        <div>
            <Grid sx={{ mt: 10 }} container spacing={3} size={8} >
                {
                    products.map(
                        (val) => {
                            return (
                                <Card key={val.id} sx={{ maxWidth: 345 }}>
                                    <CardMedia
                                        component="img"
                                        height="194"
                                        image={val.image}
                                        alt={val.title}
                                    />
                                    <CardHeader
                                        avatar={
                                            <Avatar sx={{ bgcolor: yellow[800] }} aria-label="rating">
                                                {val.rating.rate}
                                            </Avatar>
                                        }
                                        title={val.title}

                                    />
                                    <CardContent>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            {val.category}
                                        </Typography>
                                    </CardContent>

                                    <CardContent>
                                        <Typography sx={{ marginBottom: 2 }}>
                                            {val.description}
                                        </Typography>
                                        <Typography sx={{ color: 'green' }}>
                                            ${val.price}
                                        </Typography>
                                    </CardContent>
                                    <CardActions disableSpacing>
                                        <IconButton aria-label="add to favorites">
                                            <FavoriteIcon />
                                        </IconButton>
                                    </CardActions>
                                </Card>
                            )
                        }
                    )
                }
            </Grid>
        </div>
    )
}

export default Products

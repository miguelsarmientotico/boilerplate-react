import * as React from 'react';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Breadcrumbs, { breadcrumbsClasses } from '@mui/material/Breadcrumbs';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  [`& .${breadcrumbsClasses.separator}`]: {
    color: (theme.vars || theme).palette.action.disabled,
    margin: 1,
  },
  [`& .${breadcrumbsClasses.ol}`]: {
    alignItems: 'center',
  },
}));

interface NavbarBreadcrumbsProps {
  data: string[]; // Array of breadcrumbs text
}

export default function NavbarBreadcrumbs({ data }: NavbarBreadcrumbsProps) {
  console.log(data);
  return (
    <StyledBreadcrumbs
      aria-label="breadcrumb"
      separator={<NavigateNextRoundedIcon fontSize="small" />}
      sx={{
        mb: 8,
      }}
    >
      {data.map((element, index) => (
        <Typography
          key={index}
          variant="body1"
          fontWeight={index === data.length - 1 ? 600 : 400}
          color={index === data.length - 1 ? 'text.primary' : 'text.secondary'}
        >
          {element}
        </Typography>
      ))}
    </StyledBreadcrumbs>
  );
}
